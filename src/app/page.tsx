import Link from "next/link";
import AltBilgi from "@/components/site/AltBilgi";
import BelirtiSaglayici from "@/components/site/BelirtiSaglayici";
import OnGorusmeFormu from "@/components/site/OnGorusmeFormu";
import OnMuayene from "@/components/site/OnMuayene";
import UstBar from "@/components/site/UstBar";
import YolKarsilastirma from "@/components/site/YolKarsilastirma";
import { REFERANSLAR } from "@/data/referanslar";
import { ADIMLAR, ISLER, SORULAR, SOZLER } from "@/data/site";
import { vitrinFirmasi } from "@/data/vitrin";
import { SITE_URL } from "@/lib/site";

const KAP = "mx-auto max-w-6xl px-5 sm:px-8";
const BOLUM = "scroll-mt-16 py-20 sm:py-28";
const H2 = "baslik text-[2rem] sm:text-[2.75rem]";

const yapisalVeri = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Dijital Şirketim",
  url: SITE_URL,
  telephone: "+905319956930",
  areaServed: "TR",
  founder: { "@type": "Person", name: "Erdem Yavuz" },
  description:
    "Yerel işletmeler için işletme teşhisi, pazarlama uygulaması ve sonuç ölçümü.",
};

// Örnek işin durumu panelden gelir; panel yayınlayınca sayfa hemen
// yenilenir (bkz. referanslar/page.tsx).
export const revalidate = 3600;

/**
 * Müşterinin gördüğü ana sayfa. Tek çağrı var: ön görüşme. Metin
 * `src/data/site.ts`, örnek iş `referanslar.ts` ve panel.
 */
export default async function AnaSayfa() {
  const ornek = REFERANSLAR[0];
  const firma = await vitrinFirmasi(ornek.id);

  return (
    <BelirtiSaglayici>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(yapisalVeri) }}
      />
      <UstBar />
      <main className="flex-1">
        {/* Açılış */}
        <section className="bg-gradient-to-b from-sis from-60% to-kagit">
          <div className={`${KAP} pb-16 pt-12 sm:pb-24 sm:pt-20`}>
            <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
              <h1 className="baslik text-[2.9rem] sm:text-[4.6rem] lg:text-[5.4rem]">
                Reklamdan önce teşhis.
              </h1>
              <div>
                <p className="text-[18px] leading-relaxed text-murekkep sm:text-[19px]">
                  İşletmenizin müşteriyi nerede kaybettiğini sayılarla
                  buluyoruz. Önce o işi yapıyor, sonra aynı sayıya yeniden
                  bakıyoruz.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href="#gorusme"
                    className="inline-flex min-h-13 items-center rounded-lg bg-cam px-6 text-[17px] font-semibold text-white transition-colors hover:bg-cam-koyu"
                  >
                    Ücretsiz görüşme ayarla
                  </a>
                  <span className="text-[15px] text-soluk">
                    20–30 dakika, telefonda
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-12 sm:mt-16">
              <OnMuayene />
            </div>
          </div>
        </section>

        {/* Neden önce teşhis */}
        <section className={`${BOLUM} bg-sis`}>
          <div className={KAP}>
            <h2 className={`${H2} max-w-3xl`}>
              Reklamı büyütmeden önce kaybolan mesajlara bakın
            </h2>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-soluk">
              Ayda 100 mesaj alan bir işletme düşünün. 20 kişi randevu alıyor,
              15’i geliyor. Reklamı büyütmek de cevap düzenini kurmak da bu
              sayıyı 30’a çıkarabilir. Hangisinin size uyduğunu teşhis söyler.
            </p>
            <div className="mt-12">
              <YolKarsilastirma />
            </div>
          </div>
        </section>

        {/* Nasıl çalışıyoruz */}
        <section id="nasil" className={BOLUM}>
          <div className={KAP}>
            <h2 className={`${H2} max-w-3xl`}>
              Her adımın sonunda elinizde yazılı bir şey kalır
            </h2>
            <ol className="mt-12 border-t-2 border-murekkep">
              {ADIMLAR.map((a, i) => (
                <li
                  key={a.ad}
                  className="grid gap-x-8 gap-y-3 border-b border-hat py-7 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.1fr)]"
                >
                  <span className="baslik text-3xl tabular-nums text-cam">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.01em]">
                      {a.ad}
                    </h3>
                    <p className="dar mt-1 text-[16px] text-soluk">{a.sure}</p>
                  </div>
                  <p className="text-[17px] leading-relaxed">{a.is}</p>
                  <div className="rounded-lg bg-sis p-4">
                    <p className="dar text-[15px] text-soluk">Elinize geçen</p>
                    <p className="mt-1 text-[16px] font-semibold leading-snug">
                      {a.eline}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Örnek iş */}
        <section className={`${BOLUM} ters bg-cam-koyu text-white`}>
          <div className={KAP}>
            <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <div>
                <p className="text-[16px] text-nane">
                  {ornek.isletme}, {ornek.sektor.toLocaleLowerCase("tr")}
                </p>
                <h2 className={`${H2} mt-4`}>
                  Harita, müşteriyi başka adrese gönderiyordu
                </h2>
                <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/85">
                  Önce işletme kayıtlarına baktık. Google’daki konumu düzelttik,
                  randevu sayfasını kurduk ve her müşteriden aynı şekilde yorum
                  isteme düzenini başlattık.
                </p>
                <Link
                  href="/referanslar"
                  className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-nane px-6 text-[16px] font-semibold text-cam-koyu transition-colors hover:bg-white"
                >
                  Yapılan işin tamamını gör
                </Link>
              </div>
              {firma && (
                <div className="self-start rounded-xl bg-white/[0.07] p-6 sm:p-8">
                  <h3 className="text-lg font-bold">Bugünkü durum</h3>
                  <ul className="mt-4 divide-y divide-white/15">
                    {firma.yapilanlar.map((y) => (
                      <li
                        key={y.baslik}
                        className="flex items-baseline justify-between gap-6 py-3 text-[16px]"
                      >
                        {y.baslik}
                        <span className="dar flex-none text-[15px] text-nane">
                          {y.durum}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                    Sonuç rakamını, ölçüm kesinleşip işletme sahibi izin
                    verince yazıyoruz.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Neler yapıyoruz */}
        <section id="isler" className={BOLUM}>
          <div className={KAP}>
            <h2 className={`${H2} max-w-3xl`}>
              Teşhisten çıkan işi kendimiz yapıyoruz
            </h2>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-soluk">
              Hepsini birden satmıyoruz. Listenin başındaki işle başlıyor,
              sonucuna bakmadan ikinciye geçmiyoruz.
            </p>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {ISLER.map((g) => (
                <div key={g.ad}>
                  <h3 className="border-b-2 border-murekkep pb-3 text-xl font-bold tracking-[-0.01em]">
                    {g.ad}
                  </h3>
                  <ul className="divide-y divide-hat text-[17px]">
                    {g.maddeler.map((m) => (
                      <li key={m} className="py-3 leading-snug">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Yazılı sözler */}
        <section className={`${BOLUM} bg-sis`}>
          <div
            className={`${KAP} grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]`}
          >
            <div>
              <h2 className={H2}>Sözleşmede yazan dört söz</h2>
              <p className="mt-6 max-w-md text-[18px] leading-relaxed text-soluk">
                Ciro garantisi vermiyoruz. Bizim elimizde olan şeyleri yazıya
                döküyoruz.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {SOZLER.map((s) => (
                <li key={s.ad} className="rounded-xl bg-kagit p-6">
                  <h3 className="text-[18px] font-bold leading-snug">{s.ad}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-soluk">
                    {s.metin}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sorular */}
        <section id="sorular" className={BOLUM}>
          <div
            className={`${KAP} grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]`}
          >
            <h2 className={H2}>Aramadan önce sorulanlar</h2>
            <div className="border-t-2 border-murekkep">
              {SORULAR.map((s) => (
                <details key={s.soru} className="group border-b border-hat">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-[18px] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                    {s.soru}
                    <span
                      aria-hidden="true"
                      className="flex-none text-2xl font-normal leading-none text-cam transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-prose pb-6 pr-8 text-[17px] leading-relaxed text-soluk">
                    {s.cevap}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Görüşme */}
        <section id="gorusme" className={`${BOLUM} ters bg-cam text-white`}>
          <div
            className={`${KAP} grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]`}
          >
            <div>
              <h2 className={H2}>Derdinizi yarım saatte anlatın</h2>
              <p className="mt-6 max-w-md text-[18px] leading-relaxed text-white/90">
                Sizi Erdem Yavuz arar. İşinizi, müşterinin nereden geldiğini ve
                nerede kaybolduğunu konuşursunuz. Sonunda gördüğümüz ilk sorunu
                yazılı olarak gönderiyoruz.
              </p>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/90">
                Elinizde varsa hazır tutun: son bir ayda gelen mesaj ya da arama
                sayısı ve kaçının müşteri olduğu.
              </p>
            </div>
            <OnGorusmeFormu />
          </div>
        </section>
      </main>
      <AltBilgi />
    </BelirtiSaglayici>
  );
}
