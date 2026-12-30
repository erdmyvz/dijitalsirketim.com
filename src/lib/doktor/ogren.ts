import { gun, type Bilgi, type Veri } from "./kurallar.ts";

/**
 * Öğrenme haritası: bilgi deposunun genelden özele dizilmiş hâli.
 * Metinlerin hiçbiri burada durmaz; depoya yeni çözüm ya da gösterge
 * eklenince harita kendiliğinden büyür.
 */

export type Konu = { ikon: string; akilda: string; soru: string };
type Grup = {
  id: string;
  ad: string;
  ikon: string;
  ozet: string;
  konular?: { id: string; ad: string; ozet: string; ornek: string }[];
  gostergeler?: string[];
};
export type Harita = {
  dallar: Omit<Grup, "konular" | "gostergeler">[];
  anla: Grup[];
  olc: Grup[];
  konular: Record<string, Konu>;
};
export type BilgiKarti = {
  id: string;
  konu: string;
  baslik: string;
  ozet: string;
  nasil: string[];
  guc: "guclu" | "orta" | "zayif";
  neden: string;
  kaynaklar: { ad: string; url: string }[];
  istek: string | null;
  tarih: string;
};
export type Taslak = {
  id: string;
  firma: string;
  ajan: string;
  baslik: string;
  metin: string;
  neden: string;
  eksik: string;
  tarih: string;
};
export type Gunluk = {
  tarih: string;
  saat: string;
  ozet: string;
  yapilan: string[];
  sorun: string;
};
export type Karar = {
  karar: "onay" | "ret" | "cikar";
  not: string;
  tarih: string;
};
export type Istek = { id: string; metin: string; tarih: string };
/** Hatırlama kutusu: her "bildim" bir kutu ileri, "bilemedim" başa. */
export type Ogrenme = Record<string, { kutu: number; tarih: string }>;

/** Müşteri yolculuğunun bir durağı: hamleleri ve üç olası sonucu. */
export type Durak = {
  id: string;
  ad: string;
  ikon: string;
  amac: string;
  hamleler: { ad: string; ikon: string; yap: string; atlarsan: string }[];
  soz: string;
  cevaplar: Record<"evet" | "belki" | "hayir", { ad: string; yap: string }>;
  hafta?: { gun: string; is: string }[];
};
/**
 * Zihin haritasında bir durum. `hedef` sayıysa gidilecek dalın numarası,
 * yazıysa `sonlar` içinden bir son, "don" (kaldığın yer) ya da "kok"tur.
 */
export type SurecDurumu = {
  ad: string;
  ana?: boolean;
  not?: string;
  yap: string[];
  soz?: string;
  git: { hedef: number | string; not?: string }[];
  dayanak: "sozlesme" | "sistem" | "oneri";
  belge?: string;
};
type SurecOzeti = { baslik: string; alt: string; maddeler: string[] };
export type SurecHaritasi = {
  baslik: string;
  alt: string;
  kok: { ad: string; alt: string };
  dallar: { ad: string; alt: string; durumlar: SurecDurumu[] }[];
  sonlar: { id: string; ad: string; alt: string }[];
  ozet: {
    yol: SurecOzeti & { son: string };
    geri: SurecOzeti;
    son: { baslik: string; alt: string };
  };
  not: string;
};
export type Surec = {
  baslik: string;
  alt: string;
  duraklar: Durak[];
  harita?: SurecHaritasi;
};

/** Veritabanındaki `sd_bilgi` satırlarının panele yeni eklenenleri. */
export type Depo = Bilgi & {
  ogren?: Harita;
  surec?: Surec;
  kartlar?: BilgiKarti[];
  taslaklar?: Taslak[];
  gunluk?: Gunluk[];
  kararlar?: Record<string, Karar>;
  istekler?: Istek[];
  ogrenme?: Ogrenme;
};

export type Dugum = {
  /** Adresteki parça. */
  yol: string;
  ad: string;
  ikon: string;
  ozet: string;
  /** Yedi alanın görseli; site görselleriyle aynı. */
  gorsel?: string;
  alt: Dugum[];
  /** Yalnız uçlarda: konu kimliği, örneğin "cozum:hizli-yanit". */
  konu?: string;
};

export function agac(b: Depo): Dugum {
  const h = b.ogren;
  if (!h) return { yol: "", ad: "Öğren", ikon: "", ozet: "", alt: [] };

  const uc = (konu: string, yol: string, ad: string, ozet = ""): Dugum => ({
    yol,
    ad,
    konu,
    ozet: ozet || h.konular[konu]?.akilda || "",
    ikon: h.konular[konu]?.ikon ?? "lightbulb",
    alt: [],
  });
  const gosterge = (id: string) => {
    const g = b.gostergeler.find((x) => x.id === id);
    return g ? [uc(`gosterge:${id}`, id, g.ad)] : [];
  };
  const alanlar = b.teshis.map((t) => ({
    ...uc(`alan:${t.id}`, t.id, t.ad),
    gorsel: t.id,
  }));

  const icerik: Record<string, Dugum[]> = {
    "bag-kur": (b.guven ?? []).map((g) => ({
      yol: g.id,
      ad: g.ad,
      konu: `guven:${g.id}`,
      ozet: g.amac,
      ikon: g.ikon,
      alt: [],
    })),
    anla: h.anla.map((g) => ({
      yol: g.id,
      ad: g.ad,
      ikon: g.ikon,
      ozet: g.ozet,
      alt: g.konular
        ? g.konular.map((k) =>
            uc(
              `${g.id === "kok-neden" ? "kok" : "katman"}:${k.id}`,
              k.id,
              k.ad,
              k.ozet,
            ),
          )
        : alanlar,
    })),
    coz: b.teshis
      .map((t) => ({
        yol: t.id,
        ad: t.ad,
        gorsel: t.id,
        ikon: h.konular[`alan:${t.id}`]?.ikon ?? "lightbulb",
        ozet: h.konular[`alan:${t.id}`]?.akilda ?? "",
        alt: b.cozumler
          .filter((c) => c.fonksiyon === t.id)
          .map((c) => uc(`cozum:${c.id}`, c.id, c.ad, c.belirti)),
      }))
      .filter((g) => g.alt.length > 0),
    olc: h.olc.map((g) => ({
      yol: g.id,
      ad: g.ad,
      ikon: g.ikon,
      ozet: g.ozet,
      alt: (g.gostergeler ?? []).flatMap(gosterge),
    })),
    buyut: b.evreler.map((e) =>
      uc(`evre:${e.no}`, String(e.no), e.ad, e.anlam),
    ),
  };

  return {
    yol: "",
    ad: "Öğren",
    ikon: "",
    ozet: "",
    alt: h.dallar.map((d) => ({ ...d, yol: d.id, alt: icerik[d.id] ?? [] })),
  };
}

export const uclar = (d: Dugum): Dugum[] =>
  d.konu ? [d] : d.alt.flatMap(uclar);

/** Adres parçalarını izler; yol bozuksa `null`. */
export function izle(kok: Dugum, yol: string[]): Dugum[] | null {
  const iz = [kok];
  for (const p of yol) {
    const s = iz.at(-1)!.alt.find((x) => x.yol === p);
    if (!s) return null;
    iz.push(s);
  }
  return iz;
}

/** Konunun haritadaki adresi. */
export function adres(kok: Dugum, konu: string): string | null {
  const ara = (d: Dugum): string[] | null => {
    if (d.konu === konu) return [];
    for (const a of d.alt) {
      const s = ara(a);
      if (s) return [a.yol, ...s];
    }
    return null;
  };
  const y = ara(kok);
  return y ? `/panel/ogren/${y.join("/")}` : null;
}

// ---------- hatırlama ----------

/** Kutuya göre kaç gün sonra yeniden sorulur. */
const ARALIK = [0, 1, 3, 7, 16, 35];

export const biliniyor = (o: Ogrenme, konu: string) => (o[konu]?.kutu ?? 0) > 0;

export const bilinen = (o: Ogrenme, d: Dugum) =>
  uclar(d).filter((u) => biliniyor(o, u.konu!)).length;

/**
 * Bugün sorulacaklar: günü gelen tekrarlar, sonra haritanın sırasıyla
 * yeni konular. Bugün bakılan yeniden gelmez.
 */
export function bugunSorulacak(v: Veri, kok: Dugum, o: Ogrenme): Dugum[] {
  const bugun = gun(v.bugun);
  const sira = uclar(kok);
  const eski = sira.filter((u) => {
    const k = o[u.konu!];
    return (
      k &&
      k.tarih !== v.bugun &&
      bugun - gun(k.tarih) >= ARALIK[Math.min(k.kutu, ARALIK.length - 1)]
    );
  });
  return [...eski, ...sira.filter((u) => !o[u.konu!])];
}

export const bugunBakilan = (v: Veri, o: Ogrenme) =>
  Object.values(o).filter((k) => k.tarih === v.bugun).length;

export function hatirla(
  o: Ogrenme,
  konu: string,
  bildi: boolean,
  bugun: string,
): Ogrenme {
  const kutu = bildi
    ? Math.min((o[konu]?.kutu ?? 0) + 1, ARALIK.length - 1)
    : 0;
  return { ...o, [konu]: { kutu, tarih: bugun } };
}
