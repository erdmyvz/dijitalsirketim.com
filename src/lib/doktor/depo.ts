import "server-only";
import { readFile, writeFile } from "node:fs/promises";
import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Depo } from "./ogren";
import {
  KuralHatasi,
  type Ders,
  type Firma,
  type Is,
  type Olcum,
  type Veri,
  type Vitrin,
} from "./kurallar";

/**
 * Panelin kayıt katmanı: `sd_` tabloları (bkz. supabase/sirket-doktoru.sql).
 * Oturum denetimi burada DEĞİL, çağıran sayfa ve eylemlerde yapılır.
 *
 * Yerel denemede veritabanı yerine tek bir JSON dosyası kullanılabilir:
 * PANEL_YEREL_DOSYA. Üretimde bu değişken yok sayılır.
 */

/** `bilgi` satırlarının tamamıyla birlikte okunan kayıt. */
export type PanelVeri = Veri & { bilgi: Depo };

type Kayit = Omit<PanelVeri, "bugun"> & {
  vitrin: Vitrin | null;
  basvurular?: Basvuru[];
  baglanti?: Baglanti;
};

/** Sitedeki görüşme formunun satırı (bkz. supabase/schema.sql). */
export type Basvuru = {
  id: string;
  created_at: string;
  ad_soyad: string;
  telefon: string;
  eposta: string | null;
  isletme: string | null;
  mesaj: string | null;
  referans_kodu: string | null;
  donuldu: boolean;
};

const yerelDosya = () =>
  process.env.NODE_ENV === "production"
    ? undefined
    : process.env.PANEL_YEREL_DOSYA;

async function yerelOku(yol: string): Promise<Kayit> {
  return JSON.parse(await readFile(yol, "utf-8"));
}

async function yerelDegistir(yol: string, is: (k: Kayit) => void) {
  const kayit = await yerelOku(yol);
  is(kayit);
  await writeFile(yol, JSON.stringify(kayit, null, 2) + "\n");
}

function istemci() {
  return (
    createAdminClient() ??
    (() => {
      throw new KuralHatasi(
        "Veritabanı ayarları eksik. Panel kayıt okuyamıyor.",
      );
    })()
  );
}

/** Supabase hatasını günlüğe yazar, ekrana sade bir cümle bırakır. */
function denetle<T>(
  sonuc: { data: T; error: { message: string } | null },
  ne: string,
): T {
  if (sonuc.error) {
    console.error(`Panel, ${ne}:`, sonuc.error.message);
    throw new KuralHatasi(
      `Veritabanına ulaşılamadı (${ne}). Birazdan yeniden dene.`,
    );
  }
  return sonuc.data;
}

/** Vercel UTC çalışır; "bugün" Türkiye'nin günüdür. */
export function bugun(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
  }).format(new Date());
}

function grupla<T>(satirlar: { firma: string; kayit: T }[]) {
  const g: Record<string, T[]> = {};
  for (const s of satirlar) (g[s.firma] ??= []).push(s.kayit);
  return g;
}

/**
 * Supabase tek istekte en fazla 1000 satır verir ve fazlasını sessizce
 * keser. Kesilen en yeni ölçüm olurdu, bu yüzden sayfa sayfa okunur.
 */
async function olcumleriOku(db: ReturnType<typeof istemci>) {
  const SAYFA = 1000;
  const hepsi = [];
  for (let bas = 0; ; bas += SAYFA) {
    const satirlar =
      denetle(
        await db
          .from("sd_olcumler")
          .select("firma, tarih, gosterge, deger, guven, kaynak, aciklama")
          .order("tarih")
          .order("sira")
          .range(bas, bas + SAYFA - 1),
        "ölçüm okuma",
      ) ?? [];
    hepsi.push(...satirlar);
    if (satirlar.length < SAYFA) return hepsi;
  }
}

/** Bütün kayıt tek seferde okunur; veri küçük, kurallar hepsine bakar. */
export const veriOku = cache(async (): Promise<PanelVeri> => {
  const dosya = yerelDosya();
  if (dosya) return { ...(await yerelOku(dosya)), bugun: bugun() };

  const db = istemci();
  const [bilgi, firmalar, isler, olcumler, dersler] = await Promise.all([
    db.from("sd_bilgi").select("ad, veri").not("ad", "in", "(vitrin,baglanti)"),
    db.from("sd_firmalar").select("veri").order("id"),
    db.from("sd_isler").select("firma, veri").order("id"),
    olcumleriOku(db),
    db.from("sd_dersler").select("veri").order("id"),
  ]);
  const b = Object.fromEntries(
    (denetle(bilgi, "bilgi okuma") ?? []).map((x) => [x.ad, x.veri]),
  ) as Depo;
  if (!b.gostergeler || !b.cozumler || !b.evreler || !b.teshis) {
    throw new KuralHatasi("Bilgi bankası boş. Kayıtlar henüz taşınmamış.");
  }
  return {
    bugun: bugun(),
    bilgi: b,
    firmalar: (denetle(firmalar, "firma okuma") ?? []).map(
      (x) => x.veri as Firma,
    ),
    isler: grupla(
      (denetle(isler, "iş okuma") ?? []).map((x) => ({
        firma: x.firma as string,
        kayit: x.veri as Is,
      })),
    ),
    olcumler: grupla(
      olcumler.map(({ firma, aciklama, ...o }) => ({
        firma: firma as string,
        kayit: { ...o, not: aciklama } as Olcum,
      })),
    ),
    dersler: (denetle(dersler, "ders okuma") ?? []).map((x) => x.veri as Ders),
  };
});

const simdi = () => new Date().toISOString();

export async function firmaKaydet(f: Firma, yeni = false) {
  const dosya = yerelDosya();
  if (dosya) {
    return yerelDegistir(dosya, (k) => {
      const n = k.firmalar.findIndex((x) => x.id === f.id);
      if (n < 0) k.firmalar.push(f);
      else k.firmalar[n] = f;
    });
  }
  const satir = { id: f.id, veri: f, guncelleme: simdi() };
  const t = istemci().from("sd_firmalar");
  denetle(await (yeni ? t.insert(satir) : t.upsert(satir)), "firma yazma");
}

/** Tek istekte yazılır: birbirini işaretleyen işler yarım kalmaz. */
export async function islerKaydet(fid: string, isler: Is[]) {
  const dosya = yerelDosya();
  if (dosya) {
    return yerelDegistir(dosya, (k) => {
      const l = (k.isler[fid] ??= []);
      for (const i of isler) {
        const n = l.findIndex((x) => x.id === i.id);
        if (n < 0) l.push(i);
        else l[n] = i;
      }
    });
  }
  denetle(
    await istemci()
      .from("sd_isler")
      .upsert(
        isler.map((i) => ({
          firma: fid,
          id: i.id,
          veri: i,
          guncelleme: simdi(),
        })),
      ),
    "iş yazma",
  );
}

export async function olcumKaydet(fid: string, o: Olcum) {
  const dosya = yerelDosya();
  if (dosya) {
    return yerelDegistir(dosya, (k) => {
      (k.olcumler[fid] ??= []).push(o);
    });
  }
  const { not, ...alanlar } = o;
  denetle(
    await istemci()
      .from("sd_olcumler")
      .insert({ firma: fid, ...alanlar, aciklama: not }),
    "ölçüm yazma",
  );
}

export async function dersKaydet(d: Ders) {
  const dosya = yerelDosya();
  if (dosya) return yerelDegistir(dosya, (k) => void k.dersler.push(d));
  denetle(
    await istemci().from("sd_dersler").insert({ id: d.id, veri: d }),
    "ders yazma",
  );
}

/** Aranmayı bekleyen bütün başvurular ve aranmış son 20'si; yeni önce. */
export async function basvurulariOku() {
  const dosya = yerelDosya();
  if (dosya) {
    const hepsi = (await yerelOku(dosya)).basvurular ?? [];
    return {
      bekleyen: hepsi.filter((b) => !b.donuldu),
      aranan: hepsi.filter((b) => b.donuldu),
    };
  }
  const db = istemci();
  const sorgu = (donuldu: boolean) =>
    db
      .from("gorusme_talepleri")
      .select(
        "id, created_at, ad_soyad, telefon, eposta, isletme, mesaj, referans_kodu, donuldu",
      )
      .eq("donuldu", donuldu)
      .order("created_at", { ascending: false });
  const [bekleyen, aranan] = await Promise.all([
    sorgu(false),
    sorgu(true).limit(20),
  ]);
  return {
    bekleyen: (denetle(bekleyen, "başvuru okuma") ?? []) as Basvuru[],
    aranan: (denetle(aranan, "başvuru okuma") ?? []) as Basvuru[],
  };
}

export async function basvuruIsaretle(id: string, donuldu: boolean) {
  const dosya = yerelDosya();
  if (dosya) {
    return yerelDegistir(dosya, (k) => {
      const b = k.basvurular?.find((x) => x.id === id);
      if (b) b.donuldu = donuldu;
    });
  }
  denetle(
    await istemci().from("gorusme_talepleri").update({ donuldu }).eq("id", id),
    "başvuru yazma",
  );
}

/** Panelin kendi yazdığı bilgi satırları. */
export async function bilgiKaydet(satirlar: Record<string, unknown>) {
  const dosya = yerelDosya();
  if (dosya) {
    return yerelDegistir(dosya, (k) => void Object.assign(k.bilgi, satirlar));
  }
  denetle(
    await istemci()
      .from("sd_bilgi")
      .upsert(
        Object.entries(satirlar).map(([ad, veri]) => ({
          ad,
          veri,
          guncelleme: simdi(),
        })),
      ),
    "bilgi yazma",
  );
}

/** Bağlı bilgisayarın anahtar özeti; anahtarın kendisi burada durmaz. */
export type Baglanti = { ozet: string; tarih: string };

export async function baglantiOku(): Promise<Baglanti | null> {
  const dosya = yerelDosya();
  if (dosya) return (await yerelOku(dosya)).baglanti ?? null;
  const { data, error } = await istemci()
    .from("sd_bilgi")
    .select("veri")
    .eq("ad", "baglanti")
    .maybeSingle();
  if (error) denetle({ data: null, error }, "bağlantı okuma");
  return (data?.veri as Baglanti) ?? null;
}

export async function baglantiKaydet(veri: Baglanti) {
  const dosya = yerelDosya();
  if (dosya) return yerelDegistir(dosya, (k) => void (k.baglanti = veri));
  return bilgiKaydet({ baglanti: veri });
}

/** Referanslar sayfasının okuduğu, onaylanmış son hâl. Yoksa `null`. */
export async function vitrinOku(): Promise<Vitrin | null> {
  const dosya = yerelDosya();
  if (dosya) return (await yerelOku(dosya)).vitrin;
  const db = createAdminClient();
  if (!db) return null;
  const { data, error } = await db
    .from("sd_bilgi")
    .select("veri")
    .eq("ad", "vitrin")
    .maybeSingle();
  if (error) console.error("Vitrin okunamadı:", error.message);
  return (data?.veri as Vitrin) ?? null;
}

export async function vitrinKaydet(veri: Vitrin) {
  const dosya = yerelDosya();
  if (dosya) return yerelDegistir(dosya, (k) => void (k.vitrin = veri));
  denetle(
    await istemci()
      .from("sd_bilgi")
      .upsert({ ad: "vitrin", veri, guncelleme: simdi() }),
    "referans yayını",
  );
}
