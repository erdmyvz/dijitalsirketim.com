import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Adimlar from "@/components/site/Adimlar";
import Akis from "@/components/site/Akis";
import AltBilgi from "@/components/site/AltBilgi";
import OnGorusmeFormu from "@/components/site/OnGorusmeFormu";
import UstBar from "@/components/site/UstBar";
import { ALANLAR, SORULAR, SOZLER } from "@/data/site";
import ekip from "@/gorsel/ekip.webp";
import heykel from "@/gorsel/heykelk.webp";
import karar from "@/gorsel/karar.webp";
import musteri from "@/gorsel/musteri.webp";
import operasyon from "@/gorsel/operasyon.webp";
import para from "@/gorsel/para.webp";
import satis from "@/gorsel/satis.webp";
import sehir from "@/gorsel/sehir.webp";
import sokakDikey from "@/gorsel/sokak_d.webp";
import sokak from "@/gorsel/sokak_y.webp";
import telefon from "@/gorsel/telefon.webp";
import urun from "@/gorsel/urun.webp";
import { SITE_URL } from "@/lib/site";

const ALAN_GORSEL = { musteri, satis, operasyon, urun, para, karar, ekip };

const KAP = "mx-auto max-w-[1120px] px-5 sm:px-8";
const BOLUM = "scroll-mt-14 py-24 sm:py-36";
const H2 = "baslik text-[2.6rem] sm:text-[4.5rem]";
const ALT = "mt-5 text-[19px] leading-relaxed sm:text-[23px]";

const yapisalVeri = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Dijital Şirketim",
  url: SITE_URL,
  telephone: "+905319956930",
  areaServed: "TR",
  founder: { "@type": "Person", name: "Erdem Yavuz" },
  description:
    "Yerel işletmelerin sorunlarını yedi alanda tek listeye alıp sırayla çözen ve sonucu ölçen danışmanlık ve uygulama hizmeti.",
};

/**
 * Müşterinin gördüğü ana sayfa. Her bölümde bir fikir ve bir görsel
 * var; metin `src/data/site.ts`. Tek çağrı: görüşme.
 */
export default function AnaSayfa() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(yapisalVeri) }}
      />
      <UstBar />
      <main className="flex-1">
        <Akis>
          <h1 className="baslik max-w-[13ch] text-[3.1rem] sm:text-[5rem] lg:text-[6.25rem]">
            İşletmenizin bütün işi tek noktada.
          </h1>
          <p className="mt-6 max-w-[42ch] text-balance text-[19px] leading-relaxed text-ay sm:text-[23px]">
            Dağınık sorunları tek listede topluyor, sırayla çözüyoruz.
          </p>
          <a
            href="#gorusme"
            className="mt-9 inline-flex min-h-13 items-center rounded-full bg-white px-7 text-[17px] font-medium text-gece transition-colors hover:bg-ay"
          >
            Ücretsiz görüşme ayarla
          </a>
        </Akis>

        {/* Tek liste */}
        <section className="overflow-hidden bg-gumus">
          <div
            className={`${KAP} grid items-center gap-x-6 pt-24 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:py-16`}
          >
            <Reveal>
              <h2 className="baslik text-[3rem] sm:text-[5.25rem]">
                Tek liste. Atlanan iş yok.
              </h2>
              <p className={`${ALT} max-w-md text-soluk`}>
                Her işin sırası, sorumlusu ve kontrol günü yazılı.
              </p>
            </Reveal>
            <Image
              src={telefon}
              alt="Telefon ekranında örnek bir işletmenin yedi alanlık iş listesi"
              sizes="(min-width: 1024px) 640px, 100vw"
              className="mx-auto w-full max-w-[680px]"
            />
          </div>
        </section>

        {/* Yedi alan */}
        <section id="alanlar" className={BOLUM}>
          <div className={KAP}>
            <Reveal>
              <h2 className={`${H2} mx-auto max-w-[15ch] text-center`}>
                Yedi alan. Yedisine de bakıyoruz.
              </h2>
            </Reveal>
            <ul className="mt-14 grid grid-cols-2 gap-3 sm:mt-20 sm:gap-5 lg:grid-cols-4">
              {ALANLAR.map((a, i) => (
                <li
                  key={a.id}
                  className={`flex flex-col overflow-hidden rounded-[28px] bg-gumus ${
                    i === 0 ? "col-span-2" : ""
                  }`}
                >
                  <div className="px-5 pt-6 sm:px-7 sm:pt-7">
                    <h3 className="text-[19px] font-semibold tracking-[-0.022em] sm:text-[23px]">
                      {a.ad}
                    </h3>
                    <p className="mt-1 text-[15px] leading-snug text-soluk sm:text-[17px]">
                      {a.soru}
                    </p>
                  </div>
                  <Image
                    src={ALAN_GORSEL[a.id]}
                    alt=""
                    sizes="(min-width: 1024px) 380px, 50vw"
                    className={`mx-auto mt-auto w-full ${
                      i === 0 ? "max-w-[320px]" : ""
                    }`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Kimin için */}
        <section className="overflow-hidden bg-[#010616] text-white sm:bg-[#02122d]">
          <Reveal>
            <h2
              className={`${H2} mx-auto max-w-[14ch] px-5 pb-6 pt-24 text-center sm:max-w-none sm:pt-32`}
            >
              Kapısı açık her işletme için.
            </h2>
          </Reveal>
          <Image
            src={sokak}
            alt="Akşam vakti yan yana açık dükkânlar: kuaför, kombi servisi, güzellik merkezi, klinik, dil kursu"
            sizes="100vw"
            className="hidden w-full sm:block"
          />
          <Image
            src={sokakDikey}
            alt="Akşam vakti yan yana açık dükkânlar"
            sizes="100vw"
            className="w-full sm:hidden"
          />
        </section>

        {/* Dört adım */}
        <section id="nasil" className="scroll-mt-14 py-16 sm:py-24 lg:py-0">
          <h2 className="sr-only">Nasıl çalışıyoruz</h2>
          <div className={KAP}>
            <Adimlar />
            <p className="pb-10 pt-4 text-center lg:pb-32 lg:pt-0">
              <Link
                href="/yol-haritasi"
                className="inline-flex min-h-13 items-center rounded-full bg-gece px-7 text-[17px] font-medium text-white transition-colors hover:bg-gece-acik"
              >
                Bütün yolu haritada gör
              </Link>
            </p>
          </div>
        </section>

        {/* Yapılan iş */}
        <section className="bg-gumus py-3 sm:py-5">
          <div className="mx-auto max-w-[1400px] px-3 sm:px-5">
            <div className="relative overflow-hidden rounded-[32px] bg-kagit">
              <div className="px-6 pt-14 text-center sm:px-10 sm:pt-20">
                <Reveal>
                  <p className="text-[17px] text-soluk">Yıldız Beauty Home</p>
                  <h2 className={`${H2} mx-auto mt-3 max-w-[16ch]`}>
                    Harita yanlış kapıyı gösteriyordu.
                  </h2>
                  <p className={`${ALT} mx-auto max-w-xl text-soluk`}>
                    Google’daki konumu düzelttik, randevu sayfasını kurduk.
                  </p>
                  <Link
                    href="/referanslar"
                    className="mt-7 inline-flex min-h-13 items-center rounded-full bg-gece px-7 text-[17px] font-medium text-white transition-colors hover:bg-gece-acik"
                  >
                    Yapılan işi gör
                  </Link>
                </Reveal>
              </div>
              <Image
                src={sehir}
                alt="Beyaz şehir maketinde yanlış konumdan doğru konuma giden yol"
                sizes="(min-width: 1400px) 1360px, 100vw"
                className="gorsel-ust-erir mt-6 min-h-[260px] w-full sm:min-h-[340px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Yazılı sözler */}
        <section className={BOLUM}>
          <div className={KAP}>
            <Reveal>
              <h2 className={`${H2} max-w-[12ch]`}>Hepsi sözleşmede yazılı.</h2>
            </Reveal>
            <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {SOZLER.map((s) => (
                <li key={s.ad} className="border-t border-hat pt-5">
                  <h3 className="text-[21px] font-semibold leading-tight tracking-[-0.022em]">
                    {s.ad}
                  </h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-soluk">
                    {s.metin}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sorular */}
        <section id="sorular" className={`${BOLUM} bg-gumus`}>
          <div className="mx-auto max-w-[820px] px-5 sm:px-8">
            <Reveal>
              <h2 className={`${H2} text-center`}>Merak edilenler</h2>
            </Reveal>
            <div className="mt-12">
              {SORULAR.map((s) => (
                <details key={s.soru} className="group border-b border-hat">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-[19px] font-medium leading-snug tracking-[-0.015em] sm:text-[21px] [&::-webkit-details-marker]:hidden">
                    {s.soru}
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className="h-5 w-5 flex-none text-soluk transition-transform duration-300 group-open:rotate-180"
                    >
                      <path
                        d="M4 7l6 6 6-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </summary>
                  <p className="max-w-prose pb-7 pr-10 text-[17px] leading-relaxed text-soluk">
                    {s.cevap}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Görüşme */}
        <section
          id="gorusme"
          className="relative scroll-mt-14 overflow-hidden bg-[#000212] text-white"
        >
          <Image
            src={heykel}
            alt=""
            sizes="100vw"
            className="absolute inset-0 hidden h-full w-full -translate-x-[24%] object-cover lg:block"
          />
          <div
            className={`${KAP} relative grid gap-x-16 gap-y-12 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]`}
          >
            <div className="lg:flex lg:flex-col lg:justify-end">
              <h2 className="baslik text-[2.9rem] sm:text-[4.5rem] lg:sr-only">
                Yarım saat konuşalım.
              </h2>
              <Image
                src={heykel}
                alt=""
                sizes="100vw"
                className="-mx-5 mt-4 aspect-[4/3] w-[calc(100%+2.5rem)] max-w-none object-cover [mask-image:linear-gradient(#000_70%,transparent)] sm:mx-0 sm:w-full lg:hidden"
              />
            </div>
            <div>
              <p
                aria-hidden="true"
                className="baslik mb-9 hidden text-[4rem] lg:block"
              >
                Yarım saat konuşalım.
              </p>
              <OnGorusmeFormu />
            </div>
          </div>
        </section>
      </main>
      <AltBilgi />
    </>
  );
}
