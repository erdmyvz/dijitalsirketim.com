import type { Metadata } from "next";
import Link from "next/link";
import AltBilgi from "@/components/site/AltBilgi";
import UstBar from "@/components/site/UstBar";
import Reveal from "@/components/Reveal";
import KanalHaritasi from "@/components/referanslar/KanalHaritasi";
import Gelisim from "@/components/referanslar/Gelisim";
import { REFERANSLAR } from "@/data/referanslar";

export const metadata: Metadata = {
  title: "Yapılan iş | Dijital Şirketim",
  description:
    "Yıldız Beauty Home için yapılan çalışma: yanlış işletme kayıtlarının düzeltilmesinden çok kanallı müşteri akışına kadar adım adım ne yapıldı.",
  alternates: { canonical: "/referanslar" },
};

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
        <section className="border-b border-hat">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <Reveal>
              <h1 className="max-w-3xl baslik text-[2.4rem] sm:text-6xl">
                Yaptığımız işi adım adım yazıyoruz
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">
                Aşağıdaki çalışmalar gerçekten yapıldı ve işletme sahiplerinin
                onayıyla yayınlanıyor. Rakamı ancak ölçüm tamamlanınca ve
                işletme sahibi izin verince yazıyoruz: ondan önce &quot;şu
                kadar arttı&quot; demek, arkasında veri olmayan bir vaat olur.
              </p>
            </Reveal>
          </div>
        </section>

        {REFERANSLAR.map((r) => (
          <article key={r.id}>
            {/* Başlık */}
            <section className="border-b border-hat">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-md bg-cam px-3 py-1 text-[14px] font-semibold text-white">
                      {r.sektor}
                    </span>
                    {r.durum === "devam" && (
                      <span className="rounded-md border border-cam px-3 py-1 text-[14px] font-semibold text-cam">
                        Çalışma sürüyor
                      </span>
                    )}
                  </div>
                  <h2 className="mt-5 baslik text-3xl sm:text-5xl">
                    {r.isletme}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">
                    {r.ozet}
                  </p>
                </Reveal>
              </div>
            </section>

            {/* Bizden önce */}
            <section className="border-b border-hat">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <h3 className="max-w-2xl baslik text-[1.75rem] sm:text-4xl">
                    Başladığımızda tablo buydu
                  </h3>
                </Reveal>
                <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {r.problemler.map((p, i) => (
                    <Reveal key={p.baslik} delayMs={i * 60}>
                      <li className="h-full rounded-xl border border-isaret/35 bg-kagit p-5">
                        <div className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="flex-none text-base font-bold leading-6 text-isaret"
                          >
                            ✕
                          </span>
                          <div>
                            <p className="font-semibold leading-6 tracking-[-0.01em]">
                              {p.baslik}
                            </p>
                            <p className="mt-1.5 text-[16px] text-soluk">
                              {p.alt}
                            </p>
                          </div>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </section>

            {/* Hazırlık */}
            <section className="border-b border-hat">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <h3 className="max-w-2xl baslik text-[1.75rem] sm:text-4xl">
                    Her kanaldan önce yapılanlar
                  </h3>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">
                    Vitrin kurmadan önce elde ne olduğunu bilmek gerekiyordu.
                  </p>
                </Reveal>
                <ul className="mt-10 grid gap-3 lg:grid-cols-3">
                  {r.hazirlik.map((h, i) => (
                    <Reveal key={h.baslik} delayMs={i * 60}>
                      <li className="h-full rounded-xl border border-hat bg-kagit p-5">
                        <p className="font-semibold leading-6 tracking-[-0.01em]">
                          {h.baslik}
                        </p>
                        <p className="mt-1.5 text-[16px] leading-relaxed text-soluk">
                          {h.alt}
                        </p>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </section>

            {/* Kanal haritası */}
            <section className="border-b border-hat">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <h3 className="max-w-2xl baslik text-[1.75rem] sm:text-4xl">
                    Trafik birçok kanaldan geliyor, hepsi tek markaya akıyor
                  </h3>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">
                    Tek bir kanala bağlı kalmak, o kanal durduğunda işin
                    durması demek. Her kanalın vitrini ayrı kuruldu, hepsi
                    aynı yere bakıyor.
                  </p>
                </Reveal>
                <Reveal className="mt-10 block">
                  <KanalHaritasi referans={r} />
                </Reveal>
              </div>
            </section>

            {/* Döngü */}
            <section className="border-b border-hat">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <h3 className="max-w-2xl baslik text-[1.75rem] sm:text-4xl">
                    Tek seferlik müşteriyi geri getiren sistem
                  </h3>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">
                    Yeni müşteri bulmak pahalı, gelen müşteriyi geri getirmek
                    ucuz. Yorum isteme adımı iki işi birden yapıyor: hem
                    vitrine kanıt koyuyor hem eski müşteriyi geri çağırıyor.
                  </p>
                </Reveal>
                <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {r.dongu.map((d, i) => (
                    <Reveal key={d.baslik} delayMs={i * 60}>
                      <li
                        className={`h-full rounded-xl border p-5 ${
                          i === r.dongu.length - 1
                            ? "border-cam bg-sis"
                            : "border-hat bg-kagit"
                        }`}
                      >
                        <span className="text-sm font-semibold tabular-nums text-cam">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 font-semibold leading-6 tracking-[-0.01em]">
                          {d.baslik}
                        </p>
                        <p className="mt-1.5 text-[16px] leading-relaxed text-soluk">
                          {d.alt}
                        </p>
                      </li>
                    </Reveal>
                  ))}
                </ol>
                <Reveal>
                  <p className="mt-6 text-sm font-semibold text-cam">
                    05 → 01: döngü kapanır, müşteri tek seferlik olmaktan
                    çıkar.
                  </p>
                </Reveal>
              </div>
            </section>

            {/* Güncel durum */}
            <Gelisim id={r.id} />
          </article>
        ))}

        {/* Görüşme */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <Reveal>
              <h2 className="max-w-2xl baslik text-[1.75rem] sm:text-4xl">
                Kendi işinizde aynı haritayı çıkaralım mı?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soluk">
                Ücretsiz ön görüşmede nerede durduğunuza bakıyor, gördüğümüz ilk
                sorunu size yazılı olarak gönderiyoruz.
              </p>
              <Link
                href="/#gorusme"
                className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-cam px-6 text-[16px] font-semibold text-white transition-colors hover:bg-cam-koyu"
              >
                Görüşme ayarla
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <AltBilgi />
    </>
  );
}
