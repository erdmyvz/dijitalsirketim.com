"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  baglantiKaydet,
  basvuruIsaretle,
  bilgiKaydet,
  bugun,
  dersKaydet,
  firmaKaydet,
  islerKaydet,
  olcumKaydet,
  veriOku,
  vitrinKaydet,
} from "@/lib/doktor/depo";
import * as k from "@/lib/doktor/kurallar";
import { agac, hatirla, uclar } from "@/lib/doktor/ogren";
import {
  oturumAc,
  oturumKapat,
  oturumZorunlu,
  sifreDogruMu,
} from "@/lib/doktor/oturum";

/**
 * Panelin yazma eylemleri. Her biri önce oturumu denetler, kararı
 * `kurallar.ts`'e bırakır, sonra yazar. Kural hatası forma döner;
 * beklenmeyen hata yukarı fırlar.
 */

export type FormDurumu = { hata?: string; tamam?: string };

const al = (form: FormData, ad: string, uzunluk = 500) =>
  String(form.get(ad) ?? "")
    .trim()
    .slice(0, uzunluk);

/** "1.600,50" ve "1600.5" aynı sayıdır. Boşsa `null`, bozuksa NaN. */
function sayi(form: FormData, ad: string): number | null {
  const ham = al(form, ad, 40).replace(/\s/g, "");
  if (!ham) return null;
  const duz = ham.includes(",")
    ? ham.replaceAll(".", "").replace(",", ".")
    : /^-?\d{1,3}(\.\d{3})+$/.test(ham)
      ? ham.replaceAll(".", "")
      : ham;
  return /^-?\d+(\.\d+)?$/.test(duz) ? Number(duz) : NaN;
}

async function dene(is: () => Promise<FormDurumu>): Promise<FormDurumu> {
  await oturumZorunlu();
  try {
    return await is();
  } catch (e) {
    if (e instanceof k.KuralHatasi) return { hata: e.message };
    throw e;
  }
}

export async function girisYap(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  if (!(await sifreDogruMu(String(form.get("sifre") ?? "")))) {
    return { hata: "Şifre yanlış." };
  }
  await oturumAc();
  redirect("/panel");
}

export async function cikisYap() {
  await oturumKapat();
  redirect("/panel/giris");
}

export async function firmaAc(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    const f = k.firmaAc(await veriOku(), {
      id: al(form, "id", 60),
      ad: al(form, "ad", 120),
      sektor: al(form, "sektor", 60),
    });
    await firmaKaydet(f, true);
    return { tamam: f.id };
  });
  if (s.hata) return s;
  revalidatePath("/panel", "layout");
  redirect(`/panel/${s.tamam}`);
}

export async function olcumYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const fid = al(form, "firma", 60);
  const s = await dene(async () => {
    const v = await veriOku();
    const o = k.olcumYaz(v, fid, {
      gosterge: al(form, "gosterge", 60),
      deger: sayi(form, "deger") ?? NaN,
      guven: al(form, "guven", 20),
      kaynak: al(form, "kaynak"),
      tarih: al(form, "tarih", 10) || v.bugun,
      not: al(form, "not"),
    });
    await olcumKaydet(fid, o);
    return {};
  });
  if (s.hata) return s;
  revalidatePath("/panel", "layout");
  redirect(`/panel/${fid}?yazildi=olcum`);
}

export async function isAc(_: FormDurumu, form: FormData): Promise<FormDurumu> {
  const fid = al(form, "firma", 60);
  const s = await dene(async () => {
    const hedef = sayi(form, "hedef");
    const maliyet = sayi(form, "maliyet") ?? 0;
    if (Number.isNaN(hedef)) return { hata: "Hedef sayı olmalı." };
    if (Number.isNaN(maliyet) || maliyet < 0) {
      return { hata: "Maliyet sayı olmalı." };
    }
    await islerKaydet(
      fid,
      k.isAc(await veriOku(), fid, {
        cozum: al(form, "cozum", 60),
        baslik: al(form, "baslik", 160),
        hipotez: al(form, "hipotez"),
        kontrol: al(form, "kontrol", 10),
        hedef,
        maliyet,
      }),
    );
    return {};
  });
  if (s.hata) return s;
  revalidatePath("/panel", "layout");
  redirect(`/panel/${fid}?yazildi=is`);
}

export async function isKapat(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const fid = al(form, "firma", 60);
  const s = await dene(async () => {
    const { is, ders } = k.isKapat(await veriOku(), fid, al(form, "is", 20), {
      ders: al(form, "ders"),
      baska: al(form, "baska"),
    });
    if (ders) await dersKaydet(ders);
    await islerKaydet(fid, [is]);
    return {};
  });
  if (s.hata) return s;
  revalidatePath("/panel", "layout");
  redirect(`/panel/${fid}?yazildi=kapandi`);
}

export async function cevapYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    await firmaKaydet(
      k.cevapla(
        await veriOku(),
        al(form, "firma", 60),
        al(form, "alan", 60),
        al(form, "deger", 20),
        al(form, "kanit"),
      ),
    );
    return { tamam: "Yazıldı." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

/** Taslakların uyduğu dil ve kurallar; her satır ayrı bir maddedir. */
export async function profilYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    const satirlar = (ad: string) =>
      al(form, ad, 6000)
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean);
    await firmaKaydet({
      ...k.firmaBul(await veriOku(), al(form, "firma", 60)),
      hedef_kitle: al(form, "hedef_kitle") || null,
      ses: al(form, "ses") || null,
      yasakli_ifadeler: satirlar("yasakli_ifadeler"),
      ozel_kurallar: satirlar("ozel_kurallar"),
    });
    return { tamam: "Yazıldı. Sonraki taslaklar buna uyar." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

export async function izinYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    const v = await veriOku();
    const eski = k.firmaBul(v, al(form, "firma", 60));
    const not = al(form, "not");
    const izin = {
      ad: form.get("ad") === "on",
      calisma: form.get("calisma") === "on",
      rakamlar: form.get("rakamlar") === "on",
      tarih: v.bugun,
      not: not || null,
    };
    const verilen = (["ad", "calisma", "rakamlar"] as const).filter(
      (a) => izin[a] && !eski.izin[a],
    );
    if (verilen.length && !not) {
      return { hata: "İzni kimin, nasıl verdiğini nota yaz." };
    }
    const yeni = { ...eski, izin };
    await firmaKaydet(yeni);

    // İzin geri alındıysa yayındaki sayfa bir sonraki güncellemeyi
    // beklemez: firma ya da rakam hemen kalkar.
    const geriAlindi = (["ad", "calisma", "rakamlar"] as const).some(
      (a) => eski.izin[a] && !izin[a],
    );
    if (geriAlindi) {
      await vitrinKaydet(
        k.vitrin({
          ...v,
          firmalar: v.firmalar.map((f) => (f.id === yeni.id ? yeni : f)),
        }),
      );
      revalidatePath("/referanslar");
      return { tamam: "Yazıldı. Referanslar sayfası da güncellendi." };
    }
    return { tamam: "Yazıldı. Yayına çıkması için Referanslar'ı güncelle." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

export async function basvuruYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    await basvuruIsaretle(al(form, "id", 40), form.get("donuldu") === "evet");
    return { tamam: "Yazıldı." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

/** Kayıt yayın değildir: sayfa yalnız bu düğmeyle değişir. */
export async function vitrinYayinla(): Promise<FormDurumu> {
  const s = await dene(async () => {
    await vitrinKaydet(k.vitrin(await veriOku()));
    return { tamam: "Referanslar sayfası güncellendi." };
  });
  if (s.tamam) {
    revalidatePath("/panel", "layout");
    revalidatePath("/referanslar");
  }
  return s;
}

export async function guvenYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    await firmaKaydet(
      k.guvenYaz(
        await veriOku(),
        al(form, "firma", 60),
        Number(al(form, "basamak", 2)),
        al(form, "not"),
      ),
    );
    return { tamam: "Yazıldı." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

/** Taslak ya da bilgi kartı için verilen karar; düzen ertesi gün okur. */
export async function kararYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    const { bilgi, bugun } = await veriOku();
    const [tur, id] = [al(form, "tur", 10), al(form, "id", 20)];
    const karar = (["onay", "ret", "cikar"] as const).find(
      (x) => x === al(form, "karar", 10),
    );
    const liste =
      tur === "taslak" ? bilgi.taslaklar : tur === "kart" ? bilgi.kartlar : [];
    if (!karar || !liste?.some((x) => x.id === id))
      return { hata: "Kayıt bulunamadı." };
    await bilgiKaydet({
      kararlar: {
        ...bilgi.kararlar,
        [`${tur}:${id}`]: { karar, not: al(form, "not"), tarih: bugun },
      },
    });
    return { tamam: "Yazıldı." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

export async function istekYaz(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    const { bilgi, bugun } = await veriOku();
    const metin = al(form, "metin", 300);
    if (!metin) return { hata: "Ne öğrenmek istediğini yaz." };
    const eski = bilgi.istekler ?? [];
    const no = Math.max(0, ...eski.map((i) => Number(i.id.slice(2)))) + 1;
    await bilgiKaydet({
      istekler: [
        ...eski,
        { id: `i-${String(no).padStart(3, "0")}`, metin, tarih: bugun },
      ],
    });
    return { tamam: "Sıraya alındı. Cevabı bir sonraki çalışmada gelir." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}

/** Hatırlama kartının iki düğmesi. */
export async function hatirlaYaz(form: FormData): Promise<void> {
  await oturumZorunlu();
  const v = await veriOku();
  const konu = al(form, "konu", 120);
  if (!uclar(agac(v.bilgi)).some((u) => u.konu === konu)) return;
  await bilgiKaydet({
    ogrenme: hatirla(
      v.bilgi.ogrenme ?? {},
      konu,
      form.get("bildi") === "evet",
      v.bugun,
    ),
  });
  revalidatePath("/panel/ogren", "layout");
}

export async function bilgisayarBagla(
  _: FormDurumu,
  form: FormData,
): Promise<FormDurumu> {
  const s = await dene(async () => {
    const ozet = al(form, "kod", 64);
    if (!/^[0-9a-f]{64}$/.test(ozet)) return { hata: "Kod geçerli değil." };
    await baglantiKaydet({ ozet, tarih: bugun() });
    return { tamam: "Bağlandı." };
  });
  if (s.tamam) revalidatePath("/panel", "layout");
  return s;
}
