import { agac, type Depo, type SurecHaritasi } from "./ogren.ts";
import { siradaki, type Veri } from "./kurallar.ts";

/**
 * Bilgisayardan gelen bilgi deposunun biçim denetimi. Eksik ya da yarım
 * kalmış bir dosya kaydedilseydi panel, doğrusu gelene kadar açılmazdı.
 */

/** Sağlamsa `null`, değilse bozuk alanın yolu. */
type Bak = (x: unknown) => string | null;

const yazi: Bak = (x) => (typeof x === "string" ? null : "");
const sayi: Bak = (x) => (Number.isFinite(x) ? null : "");
const gun: Bak = (x) =>
  typeof x === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(x) &&
  !Number.isNaN(Date.parse(x))
    ? null
    : "";
const adres: Bak = (x) =>
  typeof x === "string" && /^https?:\/\//.test(x) ? null : "";
const belki =
  (b: Bak): Bak =>
  (x) =>
    x === undefined || x === null ? null : b(x);
const nesne = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

function ilk(ciftler: [string, string | null][]): string | null {
  const b = ciftler.find(([, s]) => s !== null);
  return b ? `${b[0]}${b[1] ? `.${b[1]}` : ""}` : null;
}
const dizi =
  (b: Bak, enAz = 0): Bak =>
  (x) =>
    Array.isArray(x) && x.length >= enAz
      ? ilk(x.map((y, i) => [String(i), b(y)]))
      : "";
const kayit =
  (alanlar: Record<string, Bak>): Bak =>
  (x) =>
    nesne(x)
      ? ilk(Object.entries(alanlar).map(([ad, b]) => [ad, b(x[ad])]))
      : "";
const sozluk =
  (b: Bak): Bak =>
  (x) =>
    nesne(x) ? ilk(Object.entries(x).map(([ad, y]) => [ad, b(y)])) : "";

const cevap = kayit({ ad: yazi, yap: yazi });
const ozet = { baslik: yazi, alt: yazi, maddeler: dizi(yazi) };
const surecHaritasi = kayit({
  baslik: yazi,
  alt: yazi,
  kok: kayit({ ad: yazi, alt: yazi }),
  dallar: dizi(
    kayit({
      ad: yazi,
      alt: yazi,
      durumlar: dizi(
        kayit({
          ad: yazi,
          not: belki(yazi),
          yap: dizi(yazi),
          soz: belki(yazi),
          git: dizi(
            kayit({
              hedef: (x) => (typeof x === "number" ? sayi(x) : yazi(x)),
              not: belki(yazi),
            }),
            1,
          ),
          dayanak: (x) =>
            x === "sozlesme" || x === "sistem" || x === "oneri" ? null : "",
          belge: belki(yazi),
        }),
        1,
      ),
    }),
    1,
  ),
  sonlar: dizi(kayit({ id: yazi, ad: yazi, alt: yazi }), 1),
  ozet: kayit({
    yol: kayit({ ...ozet, son: yazi }),
    geri: kayit(ozet),
    son: kayit({ baslik: yazi, alt: yazi }),
  }),
  not: yazi,
});

/** Haritada her yol var olan bir dala ya da sona çıkmalı. */
function yollariSina({ dallar, sonlar }: SurecHaritasi) {
  const yerler = new Set<number | string>([
    "don",
    "kok",
    ...dallar.map((_, i) => i + 1),
    ...sonlar.map((x) => x.id),
  ]);
  for (const d of dallar)
    for (const { ad, git } of d.durumlar)
      for (const { hedef } of git)
        if (!yerler.has(hedef))
          throw new Error(`"${ad}" ${hedef} yoluna gidiyor`);
}
const dal = { id: yazi, ad: yazi, ikon: yazi, ozet: yazi };

/** Bilgisayarın yazabildiği satırlar; burada olmayan ad reddedilir. */
const BICIM: Record<string, Bak> = {
  gostergeler: dizi(
    kayit({
      id: yazi,
      ad: yazi,
      birim: yazi,
      yon: yazi,
      formul: yazi,
      tazelik_gun: sayi,
    }),
    1,
  ),
  cozumler: dizi(
    kayit({
      id: yazi,
      ad: yazi,
      fonksiyon: yazi,
      onardigi: dizi(yazi),
      belirti: belki(yazi),
      uygun_degil: yazi,
      adimlar: dizi(yazi),
      gosterge: yazi,
      ajan: yazi,
      hukuk: belki(yazi),
    }),
    1,
  ),
  evreler: dizi(
    kayit({
      no: sayi,
      ad: yazi,
      anlam: yazi,
      olcut: dizi(kayit({ tur: yazi, is: yazi, basamak: belki(sayi) })),
    }),
    1,
  ),
  teshis: dizi(
    kayit({
      id: yazi,
      ad: yazi,
      sorular: dizi(
        kayit({
          id: yazi,
          katman: yazi,
          metin: yazi,
          yumusak: belki(yazi),
          basamak: belki(sayi),
        }),
      ),
    }),
    1,
  ),
  guven: dizi(
    kayit({
      no: sayi,
      id: yazi,
      ad: yazi,
      ikon: yazi,
      his: yazi,
      amac: yazi,
      soyle: dizi(yazi),
      sorma: dizi(yazi),
      gecis: yazi,
      akilda: yazi,
      soru: yazi,
    }),
    1,
  ),
  ogren: kayit({
    dallar: dizi(kayit(dal), 1),
    anla: dizi(
      kayit({
        ...dal,
        konular: belki(
          dizi(kayit({ id: yazi, ad: yazi, ozet: yazi, ornek: yazi })),
        ),
      }),
    ),
    olc: dizi(kayit({ ...dal, gostergeler: belki(dizi(yazi)) })),
    konular: sozluk(kayit({ ikon: yazi, akilda: yazi, soru: yazi })),
  }),
  surec: kayit({
    baslik: yazi,
    alt: yazi,
    duraklar: dizi(
      kayit({
        id: yazi,
        ad: yazi,
        ikon: yazi,
        amac: yazi,
        hamleler: dizi(
          kayit({ ad: yazi, ikon: yazi, yap: yazi, atlarsan: yazi }),
          1,
        ),
        soz: yazi,
        cevaplar: kayit({ evet: cevap, belki: cevap, hayir: cevap }),
        hafta: belki(dizi(kayit({ gun: yazi, is: yazi }))),
      }),
      1,
    ),
    harita: belki(surecHaritasi),
  }),
  kartlar: dizi(
    kayit({
      id: yazi,
      konu: yazi,
      baslik: yazi,
      ozet: yazi,
      nasil: dizi(yazi),
      guc: yazi,
      neden: yazi,
      kaynaklar: dizi(kayit({ ad: yazi, url: adres })),
      istek: belki(yazi),
      tarih: gun,
    }),
  ),
  taslaklar: dizi(
    kayit({
      id: yazi,
      firma: yazi,
      ajan: yazi,
      baslik: yazi,
      metin: yazi,
      neden: yazi,
      eksik: yazi,
      tarih: gun,
    }),
  ),
  arastirma: dizi(kayit({ id: yazi, soru: yazi, durum: yazi })),
  gunluk: dizi(
    kayit({
      tarih: gun,
      saat: yazi,
      ozet: yazi,
      yapilan: dizi(yazi),
      sorun: yazi,
    }),
  ),
};

/**
 * Gelen satırları eldeki kayıtla birlikte dener. Sağlamsa `null`,
 * değilse neyin bozuk olduğunu söyleyen cümle.
 */
export function depoHatasi(
  gelen: unknown,
  eldeki: Veri & { bilgi: Depo },
): string | null {
  if (!nesne(gelen) || !Object.keys(gelen).length) return "Okunamadı.";
  for (const [ad, veri] of Object.entries(gelen)) {
    if (!Object.hasOwn(BICIM, ad)) return `Bu kayıt buradan yazılmaz: ${ad}`;
    const yol = BICIM[ad](veri);
    if (yol !== null) return `Bozuk kayıt: ${ad}${yol ? `.${yol}` : ""}`;
  }
  try {
    const yeni = {
      ...eldeki,
      bilgi: { ...eldeki.bilgi, ...gelen } as Depo,
    };
    agac(yeni.bilgi);
    if (yeni.bilgi.surec?.harita) yollariSina(yeni.bilgi.surec.harita);
    for (const f of yeni.firmalar) siradaki(yeni, f.id);
  } catch (e) {
    return `Kayıtlar birbirini tutmuyor: ${e instanceof Error ? e.message : "bilinmeyen neden"}`;
  }
  return null;
}
