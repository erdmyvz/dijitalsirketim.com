/**
 * Şirket Doktoru'nun hesap ve karar kuralları.
 *
 * SSD'deki `Sistem/araclar/sistem.py` ile aynı kurallar: teşhis → iş →
 * ölçüm → ders. Burada dosya, veritabanı ya da saat okunmaz; her şey
 * `Veri` ile gelir, değişen kayıt geri döner. Testleri:
 * `testler/kurallar.test.mjs`.
 *
 * Sonucu panel ya da kişi değil bu dosya belirler. "İşe yaramadı" da
 * kayda girer.
 */

export const AJANLAR = [
  "sirket-doktoru",
  "reklam-yoneticisi",
  "metin-yazari",
  "icerik-yoneticisi",
  "musteri-temsilcisi",
] as const;
export const GUVEN = ["olcum", "beyan", "tahmin"] as const;

/** %10'dan küçük değişim "belirsiz" sayılır (varsayım). */
const ESIK = 0.1;
const DUZEY_SIRASI = [
  "kanıtlı",
  "ilk işaret",
  "karışık",
  "denenmedi",
  "işe yaramıyor",
] as const;

export type Guven = (typeof GUVEN)[number];
export type Duzey = (typeof DUZEY_SIRASI)[number];
export type Sonuc = "acik" | "ise_yaradi" | "yaramadi" | "belirsiz";

export type Gosterge = {
  id: string;
  ad: string;
  birim: string;
  yon: "artmali" | "azalmali" | "bilgi";
  formul: string;
  tazelik_gun: number;
};
export type Cozum = {
  id: string;
  ad: string;
  fonksiyon: string;
  onardigi: string[];
  belirti?: string;
  uygun_degil: string;
  adimlar: string[];
  gosterge: string;
  ajan: string;
  hukuk?: string | null;
};
export type Fonksiyon = {
  id: string;
  ad: string;
  sorular: {
    id: string;
    katman: string;
    metin: string;
    /** İşletme sahibine söylenecek hâli; rakam istemez. */
    yumusak?: string;
    basamak?: number;
  }[];
};
type Olcut = {
  tur: string;
  is: string;
  alan?: string;
  adet?: number;
  gosterge?: string;
  fonksiyon?: string;
  en_az?: number;
  /** Bu güven basamağından önce sorulmaz. */
  basamak?: number;
};
/** Güven basamağı: müşteriyle bağın hangi noktada olduğu. */
export type Basamak = {
  no: number;
  id: string;
  ad: string;
  ikon: string;
  his: string;
  amac: string;
  soyle: string[];
  sorma: string[];
  gecis: string;
  akilda: string;
  soru: string;
};
export type Evre = { no: number; ad: string; anlam: string; olcut: Olcut[] };
export type Bilgi = {
  gostergeler: Gosterge[];
  cozumler: Cozum[];
  evreler: Evre[];
  teshis: Fonksiyon[];
  guven?: Basamak[];
};

export type Kanit = { kanit: string; tarih: string };
export type Izin = {
  ad: boolean;
  calisma: boolean;
  rakamlar: boolean;
  tarih: string | null;
  not: string | null;
};
export type Firma = {
  id: string;
  ad: string;
  kendi?: boolean;
  sektor: string;
  sektor_adi: string | null;
  baslangic: string;
  hedef_kitle: string | null;
  ses?: string | null;
  yasakli_ifadeler?: string[];
  ozel_kurallar: string[];
  izin: Izin;
  nakit_riski: "var" | "yok" | null;
  temel: Record<string, boolean | null>;
  teshis: {
    tarih: string | null;
    cevaplar: Record<string, { deger: number } & Partial<Kanit>>;
  };
  kanitlar?: Record<string, Kanit>;
  vitrin: { ozet: string | null };
  guven?: { basamak: number; tarih: string; not: string };
  [alan: string]: unknown;
};
export type Olcum = {
  tarih: string;
  gosterge: string;
  deger: number;
  guven: Guven;
  kaynak: string;
  not: string;
};
type Nokta = Pick<Olcum, "tarih" | "deger" | "guven">;
export type Is = {
  id: string;
  cozum: string;
  baslik: string;
  yapan: "biz" | "firma";
  ajan: string;
  baslangic: string;
  kontrol: string;
  bitis: string | null;
  gosterge: string;
  hipotez: string;
  hedef: number | null;
  maliyet_tl: number;
  once: Nokta | null;
  sonra: Nokta | null;
  baska_degisen: string;
  sonuc: Sonuc;
  kanit: "guclu" | "zayif" | null;
  ders: string | null;
};
export type Ders = {
  id: string;
  metin: string;
  ajanlar: string[];
  sektor: string;
  tarih: string;
  dayanak: {
    firma: string;
    is: string | null;
    destekler: boolean;
    tarih: string;
  }[];
};

export type Veri = {
  bugun: string;
  bilgi: Bilgi;
  firmalar: Firma[];
  isler: Record<string, Is[]>;
  olcumler: Record<string, Olcum[]>;
  dersler: Ders[];
};

/** Kullanıcıya olduğu gibi gösterilebilen hata. */
export class KuralHatasi extends Error {}

function hata(metin: string): never {
  throw new KuralHatasi(metin);
}

// ---------- küçük yardımcılar ----------

/** Tarihi gün numarasına çevirir; geçersizse hata verir. */
export function gun(tarih: string): number {
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(tarih)
    ? Date.parse(`${tarih}T00:00:00Z`)
    : NaN;
  if (
    Number.isNaN(ms) ||
    new Date(ms).toISOString().slice(0, 10) !== tarih
  ) {
    hata("Tarih geçerli değil.");
  }
  return ms / 86_400_000;
}

export function sorular(v: Veri) {
  return v.bilgi.teshis.flatMap((f) => f.sorular);
}

export function firmaBul(v: Veri, fid: string): Firma {
  return v.firmalar.find((f) => f.id === fid) ?? hata("Firma bulunamadı.");
}

export function gostergeBul(v: Veri, id: string): Gosterge {
  return (
    v.bilgi.gostergeler.find((g) => g.id === id) ??
    hata("Gösterge listede yok.")
  );
}

const islerOf = (v: Veri, fid: string) => v.isler[fid] ?? [];

/** Tarihe göre sıralı ölçümler; aynı günde yazılış sırası korunur. */
export function olcumlerOf(v: Veri, fid: string, gosterge?: string): Olcum[] {
  return (v.olcumler[fid] ?? [])
    .filter((o) => !gosterge || o.gosterge === gosterge)
    .slice()
    .sort((a, b) => (a.tarih < b.tarih ? -1 : a.tarih > b.tarih ? 1 : 0));
}

const nokta = (o: Olcum | undefined): Nokta | null =>
  o ? { tarih: o.tarih, deger: o.deger, guven: o.guven } : null;

// ---------- kayıt ----------

export function firmaAc(
  v: Veri,
  g: { id: string; ad: string; sektor: string },
): Firma {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.id)) {
    hata("Kısa ad küçük harf, rakam ve tire olmalı: ornek-firma");
  }
  if (!g.ad.trim() || !g.sektor.trim()) hata("Ad ve sektör gerekli.");
  if (v.firmalar.some((f) => f.id === g.id)) hata("Bu kısa ad zaten var.");
  return {
    id: g.id,
    ad: g.ad.trim(),
    kendi: false,
    sektor: g.sektor.trim(),
    sektor_adi: null,
    is_modeli: null,
    olcek: null,
    il: null,
    baslangic: v.bugun,
    kaynak_dosya: null,
    hedef_kitle: null,
    ses: null,
    yasakli_ifadeler: [],
    ozel_kurallar: [],
    izin: {
      ad: false,
      calisma: false,
      rakamlar: false,
      tarih: null,
      not: null,
    },
    nakit_riski: null,
    temel: {
      harita_kaydi_dogru: null,
      randevu_yolu_calisiyor: null,
      kaynak_takibi: null,
    },
    teshis: { tarih: null, cevaplar: {} },
    vitrin: { ozet: null },
    guven: { basamak: 1, tarih: v.bugun, not: "" },
  };
}

/** Müşteriyle bağın yeni basamağı. Geri inmek de olur: güven sarsılabilir. */
export function guvenYaz(
  v: Veri,
  fid: string,
  no: number,
  not: string,
): Firma {
  const f = firmaBul(v, fid);
  if (!v.bilgi.guven?.some((b) => b.no === no)) hata("Basamak bulunamadı.");
  return { ...f, guven: { basamak: no, tarih: v.bugun, not: not.trim() } };
}

/** Teşhis sorusu, nakit riski veya temel kontrol. Kanıtsız yazılmaz. */
export function cevapla(
  v: Veri,
  fid: string,
  alan: string,
  deger: string,
  kanitMetni: string,
): Firma {
  const f = structuredClone(firmaBul(v, fid));
  if (!kanitMetni.trim()) hata("Kanıt yazılmadan cevap kaydedilmez.");
  const kanit = { kanit: kanitMetni.trim(), tarih: v.bugun };

  if (sorular(v).some((s) => s.id === alan)) {
    const puan = ["yok", "belirsiz", "var"].indexOf(deger);
    if (puan < 0) hata("Cevap var, belirsiz veya yok olmalı.");
    f.teshis.cevaplar[alan] = { deger: puan, ...kanit };
    f.teshis.tarih = v.bugun;
    return f;
  }

  const temelMi = Object.hasOwn(f.temel, alan);
  if (alan !== "nakit_riski" && !temelMi) hata("Soru bulunamadı.");
  if (deger !== "var" && deger !== "yok") hata("Cevap var veya yok olmalı.");
  if (temelMi) f.temel[alan] = deger === "var";
  else f.nakit_riski = deger;
  f.kanitlar = { ...f.kanitlar, [alan]: kanit };
  return f;
}

export function olcumYaz(
  v: Veri,
  fid: string,
  o: Omit<Olcum, "guven"> & { guven: string },
): Olcum {
  firmaBul(v, fid);
  gostergeBul(v, o.gosterge);
  if (gun(o.tarih) > gun(v.bugun)) hata("Gelecek tarihli ölçüm olmaz.");
  if (!Number.isFinite(o.deger)) hata("Değer sayı olmalı.");
  const guven = GUVEN.find((x) => x === o.guven);
  if (!guven) hata("Ölçüm mü, beyan mı, tahmin mi seç.");
  if (!o.kaynak.trim()) {
    hata("Kaynak yazılmadan ölçüm kaydedilmez (ekran, rapor, defter, kimin sözü).");
  }
  return { ...o, guven, kaynak: o.kaynak.trim(), not: o.not.trim() };
}

/** Yeni işi ve birlikte değişen işleri döndürür; yeni iş sondadır. */
export function isAc(
  v: Veri,
  fid: string,
  g: {
    cozum: string;
    hipotez: string;
    kontrol: string;
    gosterge?: string;
    hedef?: number | null;
    baslangic?: string;
    maliyet?: number;
    baslik?: string;
  },
): Is[] {
  firmaBul(v, fid);
  const c =
    v.bilgi.cozumler.find((x) => x.id === g.cozum) ?? hata("Çözüm bulunamadı.");
  const gosterge = gostergeBul(v, g.gosterge || c.gosterge).id;
  const bas = g.baslangic || v.bugun;
  const hedef = g.hedef ?? null;
  if (!g.hipotez.trim()) hata("Ne beklediğini tek cümleyle yaz.");
  if (gun(g.kontrol) <= gun(bas)) {
    hata("Kontrol tarihi başlangıçtan sonra olmalı.");
  }

  const hepsi = islerOf(v, fid);
  const once = olcumlerOf(v, fid, gosterge)
    .filter((o) => o.tarih <= bas)
    .at(-1);
  if (!once && hedef === null) {
    hata(
      `"${gostergeBul(v, gosterge).ad}" için bugünkü değer yok. Önce ölçüm yaz ya da hedef belirle; yoksa sonuç anlaşılamaz.`,
    );
  }

  const yeni: Is = {
    id: `is-${String(hepsi.length + 1).padStart(3, "0")}`,
    cozum: c.id,
    baslik: g.baslik?.trim() || c.ad,
    yapan: "biz",
    ajan: c.ajan,
    baslangic: bas,
    kontrol: g.kontrol,
    bitis: null,
    gosterge,
    hipotez: g.hipotez.trim(),
    hedef,
    maliyet_tl: g.maliyet ?? 0,
    once: nokta(once),
    sonra: null,
    baska_degisen: "",
    sonuc: "acik",
    kanit: null,
    ders: null,
  };
  const cakisan = hepsi
    .filter((i) => i.sonuc === "acik" && i.gosterge === gosterge)
    .map((i) => ({
      ...i,
      baska_degisen:
        i.baska_degisen || `${yeni.id} aynı göstergeyi etkiliyor`,
    }));
  const son = cakisan.at(-1);
  if (son) yeni.baska_degisen = `${son.id} aynı göstergeyi etkiliyor`;
  return [...cakisan, yeni];
}

export function degerlendir(
  once: number | null,
  sonra: number,
  hedef: number | null,
  yon: Gosterge["yon"],
): Exclude<Sonuc, "acik"> {
  if (yon === "bilgi") return "belirsiz";
  const isaret = yon === "artmali" ? 1 : -1;
  if (hedef !== null) {
    return (sonra - hedef) * isaret >= 0 ? "ise_yaradi" : "yaramadi";
  }
  if (once === null) return "belirsiz";
  const fark =
    once === 0
      ? isaret * (sonra > 0 ? 1 : 0)
      : ((sonra - once) / Math.abs(once)) * isaret;
  return fark >= ESIK ? "ise_yaradi" : fark <= -ESIK ? "yaramadi" : "belirsiz";
}

export function isKapat(
  v: Veri,
  fid: string,
  isId: string,
  g: { ders?: string; baska?: string } = {},
): { is: Is; ders: Ders | null } {
  const eski =
    islerOf(v, fid).find((i) => i.id === isId) ?? hata("İş bulunamadı.");
  if (eski.sonuc !== "acik") hata("Bu iş zaten kapalı.");
  const gosterge = gostergeBul(v, eski.gosterge);
  const son = olcumlerOf(v, fid, eski.gosterge)
    .filter((o) => o.tarih > eski.baslangic)
    .at(-1);
  if (!son) {
    hata(
      `İş başladıktan sonra "${gosterge.ad}" ölçülmemiş. Önce ölçüm yaz, sonra kapat.`,
    );
  }

  const baska = [eski.baska_degisen, g.baska?.trim()].filter(Boolean).join("; ");
  const olculdu =
    son.guven === "olcum" &&
    (!eski.once || eski.hedef !== null || eski.once.guven === "olcum");
  const ders = g.ders?.trim()
    ? dersEkle(v, g.ders, [eski.ajan], fid, isId)
    : null;
  return {
    ders,
    is: {
      ...eski,
      sonra: nokta(son),
      bitis: v.bugun,
      baska_degisen: baska,
      sonuc: degerlendir(
        eski.once?.deger ?? null,
        son.deger,
        eski.hedef,
        gosterge.yon,
      ),
      kanit: olculdu && !baska ? "guclu" : "zayif",
      ders: ders?.id ?? eski.ders,
    },
  };
}

// ---------- öğrenme ----------

export function dersEkle(
  v: Veri,
  metin: string,
  ajanlar: string[],
  firma: string,
  isId: string | null,
): Ders {
  return {
    id: `ders-${String(v.dersler.length + 1).padStart(3, "0")}`,
    metin: metin.trim(),
    ajanlar,
    sektor: "hepsi",
    tarih: v.bugun,
    dayanak: [{ firma, is: isId, destekler: true, tarih: v.bugun }],
  };
}

export function dersDurumu(d: Ders): "hipotez" | "doğrulandı" | "çürüdü" {
  const evet = d.dayanak.filter((x) => x.destekler);
  const hayir = d.dayanak.length - evet.length;
  if (hayir >= 2 && hayir > evet.length) return "çürüdü";
  const firmalar = new Set(evet.map((x) => x.firma)).size;
  if (evet.length >= 3 && firmalar >= 2 && hayir <= evet.length / 3) {
    return "doğrulandı";
  }
  return "hipotez";
}

/** Düzey elle yazılmaz, kapanan işlerden hesaplanır. Eşikler varsayımdır. */
export function cozumDuzeyi(v: Veri, cozum: string): Duzey {
  const kapali = v.firmalar.flatMap((f) =>
    islerOf(v, f.id)
      .filter((i) => i.cozum === cozum && i.sonuc !== "acik")
      .map((i) => ({ firma: f.id, i })),
  );
  const evet = kapali.filter((k) => k.i.sonuc === "ise_yaradi");
  const hayir = kapali.filter((k) => k.i.sonuc === "yaramadi");
  const guclu = evet.filter((k) => k.i.kanit === "guclu");
  const kesin = evet.length + hayir.length;
  if (!kesin) return "denenmedi";
  if (
    guclu.length >= 3 &&
    new Set(guclu.map((k) => k.firma)).size >= 2 &&
    evet.length / kesin >= 0.7
  ) {
    return "kanıtlı";
  }
  if (kesin >= 3 && evet.length / kesin <= 1 / 3) return "işe yaramıyor";
  return hayir.length ? "karışık" : "ilk işaret";
}

// ---------- büyüme ----------

export type Puan = { toplam: number; fonksiyon: Record<string, number> };

/** 21 cevabın hepsi yoksa puan yoktur; eksik puan gösterilmez. */
export function teshisPuani(v: Veri, f: Firma): Puan | null {
  const c = f.teshis.cevaplar;
  if (sorular(v).some((s) => ![0, 1, 2].includes(c[s.id]?.deger))) return null;
  const fonksiyon = Object.fromEntries(
    v.bilgi.teshis.map((b) => [
      b.id,
      b.sorular.reduce((t, s) => t + c[s.id].deger, 0),
    ]),
  );
  return {
    toplam: Object.values(fonksiyon).reduce((a, b) => a + b, 0),
    fonksiyon,
  };
}

function olcutTamam(v: Veri, f: Firma, o: Olcut, p: Puan | null): boolean {
  const adet = o.adet ?? 1;
  switch (o.tur) {
    case "alan":
      return (f[o.alan ?? ""] ?? null) !== null;
    case "temel":
      return f.temel[o.alan ?? ""] === true;
    case "teshis":
      return p !== null;
    case "olcum_sayisi":
      return (
        new Set(olcumlerOf(v, f.id).map((x) => x.gosterge)).size >= adet
      );
    case "olcum":
      return olcumlerOf(v, f.id, o.gosterge).length > 0;
    case "seri": {
      // Python'daki toordinal() // 7 ile aynı hafta sınırı.
      const haftalar = new Set(
        olcumlerOf(v, f.id, o.gosterge).map((x) =>
          Math.floor((gun(x.tarih) + 719_163) / 7),
        ),
      );
      return [...haftalar].some((h) =>
        Array.from({ length: adet }, (_, n) => h + n).every((x) =>
          haftalar.has(x),
        ),
      );
    }
    case "kapanan_is":
      return (
        islerOf(v, f.id).filter(
          (i) => i.sonuc === "ise_yaradi" || i.sonuc === "yaramadi",
        ).length >= adet
      );
    case "puan":
      return p !== null && p.fonksiyon[o.fonksiyon ?? ""] >= (o.en_az ?? 0);
    default:
      return hata(`Bilinmeyen ölçüt: ${o.tur}`);
  }
}

/**
 * Müşterinin güven basamağı. Kendi firmamızda ve henüz seçilmemişse
 * yoktur; o zaman hiçbir soru kilitlenmez.
 */
export function basamakBul(v: Veri, f: Firma): Basamak | null {
  if (f.kendi || !f.guven) return null;
  return v.bilgi.guven?.find((b) => b.no === f.guven!.basamak) ?? null;
}

/** `sonra`: eksik ama bugünkü güven basamağında henüz sorulmayacaklar. */
export function evreBul(
  v: Veri,
  fid: string,
): Evre & { eksik: string[]; sonra: string[] } {
  const f = firmaBul(v, fid);
  const p = teshisPuani(v, f);
  const no = basamakBul(v, f)?.no ?? Infinity;
  for (const e of v.bilgi.evreler) {
    const eksik = e.olcut.filter((o) => !olcutTamam(v, f, o, p));
    if (eksik.length || !e.olcut.length) {
      return {
        ...e,
        eksik: eksik.map((o) => o.is),
        sonra: eksik.filter((o) => no < (o.basamak ?? 1)).map((o) => o.is),
      };
    }
  }
  return hata("Evre listesi eksik.");
}

export function oneriler(v: Veri, fid: string): (Cozum & { duzey: Duzey })[] {
  const f = firmaBul(v, fid);
  const p = teshisPuani(v, f);
  const acik = new Set(
    islerOf(v, fid)
      .filter((i) => i.sonuc === "acik")
      .map((i) => i.cozum),
  );
  return v.bilgi.cozumler
    .map((c) => ({ ...c, duzey: cozumDuzeyi(v, c.id) }))
    .filter(
      (c) =>
        !acik.has(c.id) &&
        c.duzey !== "işe yaramıyor" &&
        !(f.nakit_riski === "var" && c.fonksiyon !== "para_yonetimi") &&
        !(p && c.onardigi.every((q) => f.teshis.cevaplar[q].deger === 2)),
    )
    .sort(
      (a, b) =>
        (p ? p.fonksiyon[a.fonksiyon] - p.fonksiyon[b.fonksiyon] : 0) ||
        DUZEY_SIRASI.indexOf(a.duzey) - DUZEY_SIRASI.indexOf(b.duzey),
    );
}

/** Tazelik süresi geçmiş, açık bir işin zaten izlemediği göstergeler. */
export function bayatlar(v: Veri, fid: string) {
  const son = new Map(olcumlerOf(v, fid).map((o) => [o.gosterge, o]));
  const acik = new Set(
    islerOf(v, fid)
      .filter((i) => i.sonuc === "acik")
      .map((i) => i.gosterge),
  );
  return [...son.values()].flatMap((o) => {
    const g = gostergeBul(v, o.gosterge);
    const yas = gun(v.bugun) - gun(o.tarih);
    return g.yon !== "bilgi" && !acik.has(g.id) && yas > g.tazelik_gun
      ? [{ id: g.id, ad: g.ad, gun: yas }]
      : [];
  });
}

export type Adim = {
  tur: "kapat" | "bag" | "eksik" | "bayat" | "oneri" | "teshis";
  metin: string;
};

/** Firmaya bugün gösterilecek tek adım. */
export function siradaki(v: Veri, fid: string): Adim {
  const geciken = islerOf(v, fid).find(
    (i) => i.sonuc === "acik" && i.kontrol <= v.bugun,
  );
  if (geciken) {
    return {
      tur: "kapat",
      metin: `"${geciken.baslik}" işinin kontrol günü geldi: "${gostergeBul(v, geciken.gosterge).ad}" ölç ve işi kapat.`,
    };
  }
  const { eksik, sonra } = evreBul(v, fid);
  const acik = eksik.find((e) => !sonra.includes(e));
  if (acik) return { tur: "eksik", metin: acik };
  const b0 = sonra.length ? basamakBul(v, firmaBul(v, fid)) : null;
  if (b0) {
    return {
      tur: "bag",
      metin: `Bağ kur, ${b0.no}. basamak: ${b0.ad}. ${b0.amac}`,
    };
  }
  const [b] = bayatlar(v, fid);
  if (b) {
    return {
      tur: "bayat",
      metin: `"${b.ad}" ${b.gun} gündür ölçülmedi, yenile.`,
    };
  }
  const [o] = oneriler(v, fid);
  return o
    ? { tur: "oneri", metin: `Yeni iş aç: ${o.ad} (${o.duzey}).` }
    : { tur: "teshis", metin: "Teşhisi yenile." };
}

// ---------- vitrin ----------

/**
 * Referanslar sayfasına gidecek veri. Yalnız izin verilen alanlar tek
 * tek seçilir; geri kalan hiçbir şey çıkmaz.
 */
export function vitrin(v: Veri) {
  const bizim = (fid: string) =>
    islerOf(v, fid).filter((i) => i.yapan === "biz");
  const olculen = (i: Is) =>
    i.kanit === "guclu" && (i.sonuc === "ise_yaradi" || i.sonuc === "yaramadi");
  const musteri = v.firmalar.filter((f) => !f.kendi && bizim(f.id).length > 0);
  const kapali = musteri.flatMap((f) => bizim(f.id).filter(olculen));

  return {
    guncelleme: v.bugun,
    firma_sayisi: musteri.length,
    olculen_is: kapali.length,
    ise_yarayan: kapali.filter((i) => i.sonuc === "ise_yaradi").length,
    firmalar: musteri
      .filter((f) => f.izin.ad && f.izin.calisma)
      .map((f) => ({
        id: f.id,
        ad: f.ad,
        sektor: f.sektor_adi || f.sektor,
        ozet: f.vitrin.ozet,
        yapilanlar: bizim(f.id).map((i) => ({
          baslik: i.baslik,
          baslangic: i.baslangic,
          durum: i.sonuc === "acik" ? "sürüyor" : "tamamlandı",
        })),
        sonuclar: bizim(f.id)
          .filter((i) => f.izin.rakamlar && olculen(i))
          .map((i) => ({
            gosterge: gostergeBul(v, i.gosterge).ad,
            birim: gostergeBul(v, i.gosterge).birim,
            once: i.once?.deger ?? null,
            once_tarih: i.once?.tarih ?? null,
            sonra: i.sonra!.deger,
            sonra_tarih: i.sonra!.tarih,
            sonuc: i.sonuc as string,
          })),
        siradaki: bizim(f.id)
          .filter((i) => i.sonuc === "acik")
          .sort((a, b) =>
            a.kontrol < b.kontrol ? -1 : a.kontrol > b.kontrol ? 1 : 0,
          )
          .map((i) => ({
            baslik: i.baslik,
            olcu: gostergeBul(v, i.gosterge).ad,
            kontrol: i.kontrol,
          })),
      })),
  };
}

export type Vitrin = ReturnType<typeof vitrin>;
