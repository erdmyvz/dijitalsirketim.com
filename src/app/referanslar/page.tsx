import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import AltBilgi from "@/components/site/AltBilgi";
import { Isaret } from "@/components/site/Marka";
import UstBar from "@/components/site/UstBar";
import Dongu from "@/components/referanslar/Dongu";
import Gelisim from "@/components/referanslar/Gelisim";
import { REFERANSLAR } from "@/data/referanslar";
import musteri from "@/gorsel/musteri.webp";
import operasyon from "@/gorsel/operasyon.webp";
import para from "@/gorsel/para.webp";
import satis from "@/gorsel/satis.webp";
import sehir from "@/gorsel/sehir.webp";
import urun from "@/gorsel/urun.webp";

export const metadata: Metadata = {
  title: "Yapılan iş | Dijital Şirketim",
  description:
    "Yıldız Beauty Home için yapılan çalışma: yanlış harita konumundan beş kanallı müşteri akışına, adım adım.",
  alternates: { canonical: "/referanslar" },
};

/** Kanal kutularındaki nesne; anahtar `referanslar.ts`'teki kanal kimliği. */
const KANAL_GORSEL: Record<string, StaticImageData> = {
  haritalar: musteri,
  "web-sitesi": operasyon,
  instagram: urun,
  telegram: satis,
  "ucretli-reklam": para,
};

const KAP = "mx-auto max-w-[1120px] px-5 sm:px-8";
const BOLUM = "py-24 sm:py-32";
const H3 = "baslik text-[2.4rem] sm:text-[4rem]";

/**
 * Referans sayfası. Bugün tek kayıt var; REFERANSLAR dizisine yenisi
 * eklendiğinde sayfa kendiliğinden büyür.
 *
 * Anlatı `referanslar.ts`'ten, durum ve rakamlar panelden gelir. Rakam
 * elle yazılmaz: izin ve ölçüm süzgeci `lib/doktor/kurallar.ts`'te
 * (bkz. src/data/vitrin.ts).
 */

// Panel yayınlayınca sayfa hemen yenilenir; bu süre yalnızca o sırada
// veritabanına ulaşılamadıysa devreye giren emniyet payıdır.
export const revalidate = 3600;

export default function ReferanslarSayfasi() {
  return (
    <>
      <UstBar />
      <main className="flex-1">
        <h1 className="sr-only">Yaptığımız işler</h1>
        {REFERANSLAR.map((r) => (
          <article key={r.id}>
            {/* Açılış */}
            <section className="overflow-hidden bg-kagit text-center">
              <div className={`${KAP} pt-20 sm:pt-28`}>
                <p className="text-[19px] font-medium sm:text-[21px]">
                  {r.isletme}
                </p>
                <p className="mt-1 text-[17px] text-soluk">
                  {r.sektor}
                  {r.durum === "devam" && ", çalışma sürüyor"}
                </p>
                <h2 className="baslik mx-auto mt-5 max-w-[14ch] text-[3rem] sm:text-[5.75rem]">
                  {r.baslik}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-[19px] leading-relaxed text-soluk sm:text-[23px]">
                  {r.ozet}
                </p>
              </div>
              <Image
                src={sehir}
                alt="Beyaz şehir maketinde yanlış konumdan doğru konuma giden yol"
                preload
                sizes="100vw"
                className="gorsel-ust-erir mt-6 min-h-[270px] w-full sm:min-h-[420px] object-cover"
              />
            </section>

            {/* Başladığımızda */}
            <section className={`${BOLUM} bg-gece-koyu text-white`}>
              <div className={KAP}>
                <Reveal>
                  <h3 className={H3}>Başladığımızda</h3>
                </Reveal>
                <ul className="mt-10">
                  {r.problemler.map((p) => (
                    <li
                      key={p.baslik}
                      className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 border-t border-white/15 py-5 sm:py-7"
                    >
                      <span className="text-[23px] font-semibold tracking-[-0.025em] sm:text-[34px]">
                        {p.baslik}
                      </span>
                      <span className="text-[17px] text-ay sm:text-[19px]">
                        {p.alt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Kanallar */}
            <section className={`${BOLUM} bg-gumus`}>
              <div className={KAP}>
                <Reveal>
                  <h3 className={`${H3} mx-auto max-w-[16ch] text-center`}>
                    Her kanal tek noktaya çıkıyor.
                  </h3>
                </Reveal>
                <ul className="mt-14 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {r.kanallar.map((k, i) => (
                    <li
                      key={k.id}
                      className={`flex items-center justify-between gap-2 overflow-hidden rounded-[28px] bg-kagit py-3 pl-7 pr-3 sm:flex-col sm:items-start sm:pb-7 sm:pr-7 ${
                        i > 0 ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="sm:order-2">
                        <h4 className="text-[23px] font-semibold tracking-[-0.025em]">
                          {k.ad}
                        </h4>
                        <p className="mt-1 text-[17px] leading-snug text-soluk">
                          {k.alt}
                        </p>
                      </div>
                      <Image
                        src={KANAL_GORSEL[k.id]}
                        alt=""
                        sizes="220px"
                        className="w-32 flex-none sm:w-52 sm:self-center"
                      />
                    </li>
                  ))}
                  <li className="order-first flex min-h-44 flex-col justify-between rounded-[28px] bg-gradient-to-br from-gece-acik to-gece-koyu p-7 text-white sm:min-h-52 lg:order-1">
                    <Isaret className="h-12 w-auto self-start" />
                    <p className="text-[23px] font-semibold tracking-[-0.025em]">
                      {r.isletme}
                    </p>
                  </li>
                </ul>
              </div>
            </section>

            {/* Döngü */}
            <section className={BOLUM}>
              <div className={KAP}>
                <Dongu adimlar={r.dongu} />
              </div>
            </section>

            {/* Güncel durum */}
            <Gelisim id={r.id} />
          </article>
        ))}

        <section className={`${BOLUM} text-center`}>
          <div className={KAP}>
            <Reveal>
              <h2 className={`${H3} mx-auto max-w-[14ch]`}>
                Sıradaki işletme sizinki olsun.
              </h2>
              <Link
                href="/#gorusme"
                className="mt-9 inline-flex min-h-13 items-center rounded-full bg-gece px-7 text-[17px] font-medium text-white transition-colors hover:bg-gece-acik"
              >
                Ücretsiz görüşme ayarla
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <AltBilgi />
    </>
  );
}
