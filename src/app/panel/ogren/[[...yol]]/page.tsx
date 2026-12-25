import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Anlatim } from "@/components/panel/anlatim";
import Form from "@/components/panel/Form";
import { Ikon } from "@/components/panel/ikon";
import { ALAN, Kart, Ok, Satir, tarihYaz } from "@/components/panel/parcalar";
import { Sekil } from "@/components/panel/sekil";
import ekip from "@/gorsel/ekip.webp";
import karar from "@/gorsel/karar.webp";
import musteri from "@/gorsel/musteri.webp";
import operasyon from "@/gorsel/operasyon.webp";
import para from "@/gorsel/para.webp";
import satis from "@/gorsel/satis.webp";
import urun from "@/gorsel/urun.webp";
import { veriOku } from "@/lib/doktor/depo";
import {
  adres,
  agac,
  bilinen,
  biliniyor,
  bugunBakilan,
  bugunSorulacak,
  izle,
  uclar,
  type BilgiKarti,
  type Dugum,
} from "@/lib/doktor/ogren";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { hatirlaYaz, istekYaz, kararYaz } from "../../eylemler";

const GORSEL: Record<string, StaticImageData> = {
  musteri_bulma: musteri,
  satis,
  operasyon,
  urun_gelistirme: urun,
  para_yonetimi: para,
  karar_alma: karar,
  ekip_kurma: ekip,
};
const GUC = {
  guclu: "Güçlü kanıt",
  orta: "Orta kanıt",
  zayif: "Zayıf kanıt",
} as const;
const GUNLUK_KART = 3;

/** "Bildim" ve "Bilemedim": hangi gün yeniden sorulacağını belirler. */
function Bildim({ konu }: { konu: string }) {
  return (
    <form action={hatirlaYaz} className="flex flex-wrap gap-2">
      <input type="hidden" name="konu" value={konu} />
      <button
        name="bildi"
        value="evet"
        className="min-h-11 rounded-full bg-gece px-6 text-sm font-semibold text-white transition-colors hover:bg-gece-acik"
      >
        Bildim
      </button>
      <button
        name="bildi"
        value="hayir"
        className="min-h-11 rounded-full border border-hat px-6 text-sm font-semibold transition-colors hover:border-soluk"
      >
        Bilemedim
      </button>
    </form>
  );
}

function Kaynakli({ k }: { k: BilgiKarti }) {
  return (
    <li className="border-t border-hat/60 pt-6 first:border-0 first:pt-0">
      <h3 className="text-lg font-semibold leading-snug">{k.baslik}</h3>
      <p className="mt-2">{k.ozet}</p>
      <ul className="mt-4 space-y-2.5">
        {k.nasil.map((n) => (
          <li key={n} className="flex gap-3">
            <Ikon ad="check" className="mt-0.5 size-5 text-gece-acik" />
            <span className="min-w-0">{n}</span>
          </li>
        ))}
      </ul>
      <details className="group mt-3">
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-soluk">
          {GUC[k.guc]} · {tarihYaz(k.tarih)}
          <Ok />
        </summary>
        <div className="space-y-3 pb-2 text-sm">
          <p className="text-soluk">{k.neden}</p>
          <ul>
            {k.kaynaklar
              .filter((x) => x.url.startsWith("https://"))
              .map((x) => (
                <li key={x.url}>
                  <a
                    href={x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center break-words underline underline-offset-4"
                  >
                    {x.ad}
                  </a>
                </li>
              ))}
          </ul>
          <Form eylem={kararYaz} dugme="Bu bilgiyi çıkar" sade>
            <input type="hidden" name="tur" value="kart" />
            <input type="hidden" name="id" value={k.id} />
            <input type="hidden" name="karar" value="cikar" />
          </Form>
        </div>
      </details>
    </li>
  );
}

/**
 * Öğren: bütün resimden tek konuya, her adımda bir kat yakınlaşan harita.
 * Boş yol bütün resimdir.
 */
export default async function OgrenSayfasi({
  params,
}: PageProps<"/panel/ogren/[[...yol]]">) {
  await oturumZorunlu();
  const [{ yol = [] }, v] = await Promise.all([params, veriOku()]);
  const kok = agac(v.bilgi);
  const iz = izle(kok, yol.map(decodeURIComponent));
  if (!iz) notFound();

  // Site yayına çıktıktan sonra, ilk eşitlemeye kadar.
  if (!kok.alt.length) {
    return (
      <Kart baslik="Harita hazırlanıyor">
        <p className="text-soluk">
          Bilgi deposu panele ilk gönderildiğinde burada açılır.
        </p>
      </Kart>
    );
  }

  const o = v.bilgi.ogrenme ?? {};
  const kartlar = (v.bilgi.kartlar ?? [])
    .filter((k) => v.bilgi.kararlar?.[`kart:${k.id}`]?.karar !== "cikar")
    .reverse();
  const adresi = (n: number) =>
    ["/panel/ogren", ...iz.slice(1, n + 1).map((d) => d.yol)].join("/");

  const d = iz.at(-1)!;
  const uc = d.konu !== undefined;
  // Uçta kardeşler çizilir, durulan yer yanar: konu haritadaki yeriyle akılda kalır.
  const ust = uc ? iz.at(-2)! : d;
  const ustAdres = adresi(uc ? iz.length - 2 : iz.length - 1);
  const secili = uc ? ust.alt.indexOf(d) : undefined;
  const parcalar = ust.alt.map((x) => ({
    ad: x.ad,
    ikon: x.ikon,
    href: `${ustAdres}/${x.yol}`,
    oran: uclar(x).length ? bilinen(o, x) / uclar(x).length : 0,
  }));
  const toplam = uclar(d).length;
  const bilinenSayi = bilinen(o, d);
  const gorselli = !uc && d.alt.some((x) => x.gorsel);
  const konuBilgi = d.konu ? v.bilgi.ogren?.konular[d.konu] : undefined;
  const basamak = v.bilgi.guven?.find((b) => `guven:${b.id}` === d.konu);
  const akilda = basamak?.akilda ?? konuBilgi?.akilda;

  const sorulacak = bugunSorulacak(v, kok, o);
  const bakilan = bugunBakilan(v, o);
  const kart = yol.length === 0 ? sorulacak[0] : undefined;
  const kartBilgi = kart?.konu ? v.bilgi.ogren?.konular[kart.konu] : undefined;
  const kartBasamak = v.bilgi.guven?.find(
    (b) => `guven:${b.id}` === kart?.konu,
  );

  const liste = (x: Dugum) => {
    const [b, t] = [bilinen(o, x), uclar(x).length];
    return (
      <li key={x.yol}>
        <Link
          href={`${ustAdres}/${x.yol}`}
          className="group flex min-h-16 items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/10"
        >
          <span
            className={`grid size-11 flex-none place-items-center rounded-full ${
              t && b === t ? "bg-white text-gece" : "bg-white/12"
            }`}
          >
            <Ikon ad={x.ikon} className="size-5.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-semibold leading-snug">
              {x.ad}
            </span>
            <span className="block text-sm text-ay">{x.ozet}</span>
          </span>
          {!x.konu && (
            <span className="shrink-0 text-sm tabular-nums text-ay">
              {b}/{t}
            </span>
          )}
        </Link>
      </li>
    );
  };

  return (
    <>
      {iz.length > 1 && (
        <nav aria-label="Haritadaki yerin" className="-mb-2">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-soluk">
            {iz.slice(0, -1).map((x, i) => (
              <li key={i} className="flex items-center gap-2">
                <Link
                  href={adresi(i)}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-murekkep hover:underline"
                >
                  {i === 0 ? "Bütün resim" : x.ad}
                </Link>
                <span aria-hidden="true">›</span>
              </li>
            ))}
            <li
              aria-current="page"
              className="sr-only font-semibold text-murekkep sm:not-sr-only"
            >
              {d.ad}
            </li>
          </ol>
        </nav>
      )}

      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[linear-gradient(160deg,#1f3259,#0a1429_62%)] p-5 text-white sm:p-8 lg:grid-cols-[20rem_1fr] lg:gap-12">
        <Sekil
          dal={iz[1]?.yol}
          parcalar={parcalar}
          secili={secili}
          merkez={
            uc ? (
              <Ikon ad={d.ikon} className="size-16" />
            ) : (
              <span>
                <span className="block text-4xl font-semibold tracking-[-0.03em] tabular-nums">
                  {bilinenSayi}
                  <span className="text-xl text-ay">/{toplam}</span>
                </span>
                <span className="text-sm text-ay">konu biliyorsun</span>
              </span>
            )
          }
        />
        <div className="min-w-0">
          <h1 className="break-words text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {iz.length === 1 ? "Bütün resim" : d.ad}
          </h1>
          {uc ? (
            <p className="mt-4 text-2xl leading-snug text-ay sm:text-3xl">
              {akilda}
            </p>
          ) : (
            <>
              <p className="mt-2 text-ay">
                {iz.length === 1
                  ? "Bir işletmeyi büyütmenin beş parçası. Birine dokun, içine gir."
                  : d.ozet}
              </p>
              {!gorselli && (
                <ul className="-mx-3 mt-5 space-y-1">{d.alt.map(liste)}</ul>
              )}
            </>
          )}
        </div>
      </section>

      {gorselli && (
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {d.alt.map((x) => (
            <li key={x.yol}>
              <Link
                href={`${ustAdres}/${x.yol}`}
                className="group flex h-full flex-col rounded-3xl bg-kagit p-4 sm:p-5"
              >
                {x.gorsel && GORSEL[x.gorsel] && (
                  <Image
                    src={GORSEL[x.gorsel]}
                    alt=""
                    sizes="(min-width: 1024px) 14rem, 45vw"
                    className="mx-auto aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="mt-3 font-semibold leading-snug">{x.ad}</span>
                <span className="mt-1 text-sm text-soluk">{x.ozet}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {uc && (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[3fr_2fr]">
          <div className="min-w-0 space-y-5">
            {d.gorsel && GORSEL[d.gorsel] && (
              <Image
                src={GORSEL[d.gorsel]}
                alt=""
                sizes="(min-width: 1024px) 36rem, 100vw"
                className="mx-auto w-full max-w-52 object-contain sm:max-w-xs"
              />
            )}
            <Anlatim v={v} kok={kok} konu={d.konu!} />
          </div>
          <div className="min-w-0 space-y-5">
            <Kart baslik="Aklında mı?">
              <p className="mb-4 text-sm text-soluk">
                {biliniyor(o, d.konu!)
                  ? "Biliyorsun. Unutmaman için arada yeniden sorulur."
                  : "Sayfayı kapatıp tek cümleyle anlatabiliyor musun?"}
              </p>
              <Bildim konu={d.konu!} />
            </Kart>
            {kartlar.some((k) => k.konu === d.konu) && (
              <Kart baslik="Araştırmadan">
                <ul className="space-y-6">
                  {kartlar
                    .filter((k) => k.konu === d.konu)
                    .map((k) => (
                      <Kaynakli key={k.id} k={k} />
                    ))}
                </ul>
              </Kart>
            )}
            {ust.alt[secili! + 1] && (
              <Link
                href={`${ustAdres}/${ust.alt[secili! + 1].yol}`}
                className="flex min-h-16 items-center gap-4 rounded-3xl bg-kagit p-5 sm:px-7"
              >
                <Ikon
                  ad={ust.alt[secili! + 1].ikon}
                  className="size-7 text-gece-acik"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-soluk">Sıradaki</span>
                  <span className="font-semibold">
                    {ust.alt[secili! + 1].ad}
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      )}

      {yol.length === 0 && (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {kart && (
            <Kart
              baslik={
                bakilan < GUNLUK_KART
                  ? `Bugünkü kart, ${bakilan + 1}/${GUNLUK_KART}`
                  : "Bugünlük tamam"
              }
            >
              <details key={kart.konu} className="group" open={false}>
                <summary className="cursor-pointer list-none">
                  <span className="flex flex-col items-center gap-5 rounded-3xl bg-gumus px-5 py-10 text-center">
                    <span className="grid size-20 place-items-center rounded-full bg-gece text-white">
                      <Ikon ad={kart.ikon} className="size-10" />
                    </span>
                    <span className="text-xl font-semibold leading-snug">
                      {kartBasamak?.soru ?? kartBilgi?.soru ?? kart.ad}
                    </span>
                    <span className="text-sm text-soluk group-open:hidden">
                      Önce aklından söyle, sonra dokun
                    </span>
                  </span>
                </summary>
                <div className="space-y-5 pt-5">
                  <p className="text-2xl font-semibold leading-snug tracking-[-0.02em]">
                    {kartBasamak?.akilda ?? kartBilgi?.akilda}
                  </p>
                  <Bildim konu={kart.konu!} />
                  <Link
                    href={adres(kok, kart.konu!) ?? "/panel/ogren"}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-gece-acik underline-offset-4 hover:underline"
                  >
                    {kart.ad}: tamamını aç
                  </Link>
                </div>
              </details>
            </Kart>
          )}

          <div className="min-w-0 space-y-5">
            <Kart baslik="Yeni öğrenilenler">
              {kartlar.length ? (
                <ul className="-mx-3">
                  {kartlar.slice(0, 5).map((k) => (
                    <li key={k.id}>
                      <Link
                        href={adres(kok, k.konu) ?? "/panel/ogren"}
                        className="flex min-h-16 items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors hover:bg-gumus"
                      >
                        <span className="grid size-11 flex-none place-items-center rounded-full bg-gumus text-gece-acik">
                          <Ikon
                            ad={
                              uclar(kok).find((u) => u.konu === k.konu)?.ikon ??
                              ""
                            }
                          />
                        </span>
                        <span className="min-w-0 font-semibold leading-snug">
                          {k.baslik}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-soluk">
                  Sistem araştırdıkça burada birikir.
                </p>
              )}
            </Kart>
            <Kart baslik="Merak ettiğini sor">
              <Form eylem={istekYaz} dugme="Araştırsın" sade>
                <Satir
                  etiket="Soru"
                  ipucu="Kaynağıyla araştırılır, cevap burada kart olarak çıkar."
                >
                  <input
                    name="metin"
                    required
                    maxLength={300}
                    className={ALAN}
                  />
                </Satir>
              </Form>
              {(v.bilgi.istekler ?? [])
                .filter(
                  (i) => !(v.bilgi.kartlar ?? []).some((k) => k.istek === i.id),
                )
                .map((i) => (
                  <p key={i.id} className="mt-4 text-sm text-soluk">
                    Sırada: {i.metin}
                  </p>
                ))}
            </Kart>
          </div>
        </div>
      )}
    </>
  );
}
