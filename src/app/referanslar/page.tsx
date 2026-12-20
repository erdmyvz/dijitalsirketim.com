import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import KanalHaritasi from "@/components/referanslar/KanalHaritasi";
import { REFERANSLAR } from "@/data/referanslar";

export const metadata: Metadata = {
  title: "Referanslar | Dijital Şirketim",
  description:
    "Yıldız Beauty Home için yapılan çalışma: yanlış işletme kayıtlarının düzeltilmesinden çok kanallı müşteri akışına kadar adım adım ne yapıldı.",
  alternates: { canonical: "/referanslar" },
};

/**
 * Referans sayfası. Bugün tek kayıt var; REFERANSLAR dizisine yenisi
 * eklendiğinde sayfa kendiliğinden büyür.
 *
 * Sonuç rakamı yazılmıyor — `referanslar.ts`'teki 2. kurala bakın.
 * Yol haritasındaki 3. faz zaten "referans ancak gerçek sonuçtan
 * sonra yazılır" diyor; ölçülmemiş bir artışı buraya yazmak o sözle
 * çelişirdi.
 */
export default function ReferanslarSayfasi() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-cizgi">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <Reveal>
              <p className="etiket text-zinc-500">Referanslar</p>
              <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-balance sm:text-5xl">
                Yapılan işin kendisi, sonucun sözü değil.
              </h1>
              <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                Aşağıdaki çalışmalar gerçekten yapıldı ve işletme sahiplerinin
                onayıyla yayınlanıyor. Rakam vermiyoruz: ölçüm tamamlanmadan
                &quot;şu kadar arttı&quot; demek, arkasında veri olmayan bir
                vaat olur.
              </p>
            </Reveal>
          </div>
        </section>

        {REFERANSLAR.map((r) => (
          <article key={r.id}>
            {/* Başlık */}
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-indigo-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      {r.sektor}
                    </span>
                    {r.durum === "devam" && (
                      <span className="rounded-full border border-altin/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-altin">
                        Çalışma sürüyor
                      </span>
                    )}
                  </div>
                  <h2 className="mt-5 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                    {r.isletme}
                  </h2>
                  <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                    {r.ozet}
                  </p>
                </Reveal>
              </div>
            </section>

            {/* Bizden önce */}
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <p className="etiket text-red-400">Bizden önce</p>
                  <h3 className="mt-4 max-w-2xl text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    Başladığımızda tablo buydu
                  </h3>
                </Reveal>
                <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {r.problemler.map((p, i) => (
                    <Reveal key={p.baslik} delayMs={i * 60}>
                      <li className="h-full rounded-2xl border border-red-900/40 bg-yuzey-2 p-5">
                        <div className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="flex-none text-base font-bold leading-6 text-red-400"
                          >
                            ✕
                          </span>
                          <div>
                            <p className="font-semibold leading-6 tracking-[-0.01em]">
                              {p.baslik}
                            </p>
                            <p className="mt-1.5 text-sm text-zinc-500">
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
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <p className="etiket text-indigo-400">Hazırlık</p>
                  <h3 className="mt-4 max-w-2xl text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    Her kanaldan önce yapılanlar
                  </h3>
                  <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                    Vitrin kurmadan önce elde ne olduğunu bilmek gerekiyordu.
                  </p>
                </Reveal>
                <ul className="mt-10 grid gap-3 lg:grid-cols-3">
                  {r.hazirlik.map((h, i) => (
                    <Reveal key={h.baslik} delayMs={i * 60}>
                      <li className="h-full rounded-2xl border border-cizgi bg-yuzey p-5">
                        <p className="font-semibold leading-6 tracking-[-0.01em]">
                          {h.baslik}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                          {h.alt}
                        </p>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </section>

            {/* Kanal haritası */}
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <p className="etiket text-indigo-400">Kurulan kanallar</p>
                  <h3 className="mt-4 max-w-2xl text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    Trafik birçok kanaldan geliyor, hepsi tek markaya akıyor
                  </h3>
                  <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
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
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <p className="etiket text-altin">Döngü</p>
                  <h3 className="mt-4 max-w-2xl text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    Tek seferlik müşteriyi geri getiren sistem
                  </h3>
                  <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                    Yeni müşteri bulmak pahalı, gelen müşteriyi geri getirmek
                    ucuz. Yorum isteme adımı iki işi birden yapıyor: hem
                    vitrine kanıt koyuyor hem eski müşteriyi geri çağırıyor.
                  </p>
                </Reveal>
                <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {r.dongu.map((d, i) => (
                    <Reveal key={d.baslik} delayMs={i * 60}>
                      <li
                        className={`h-full rounded-2xl border p-5 ${
                          i === r.dongu.length - 1
                            ? "border-altin/50 bg-altin/[0.06]"
                            : "border-cizgi bg-yuzey"
                        }`}
                      >
                        <span className="text-sm font-semibold tabular-nums text-altin">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 font-semibold leading-6 tracking-[-0.01em]">
                          {d.baslik}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                          {d.alt}
                        </p>
                      </li>
                    </Reveal>
                  ))}
                </ol>
                <Reveal>
                  <p className="mt-6 text-sm font-semibold text-altin">
                    05 → 01: döngü kapanır, müşteri tek seferlik olmaktan
                    çıkar.
                  </p>
                </Reveal>
              </div>
            </section>

            {/* Sıradaki */}
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <p className="etiket text-altin">Bundan sonrası</p>
                  <h3 className="mt-4 max-w-2xl text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    Mevcut sistemle yapılacaklar
                  </h3>
                  <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                    Buraya kadarı elle yapıldı. Bundan sonrası, sitede
                    anlatılan modüllerin aynı işi daha hızlı yapması.
                  </p>
                </Reveal>
                <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {r.siradaki.map((s, i) => (
                    <Reveal key={s.baslik} delayMs={i * 60}>
                      <li className="h-full rounded-2xl border border-dashed border-altin/30 bg-yuzey/50 p-5">
                        <p className="font-semibold leading-6 tracking-[-0.01em] text-altin">
                          {s.baslik}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                          {s.alt}
                        </p>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </section>

            {/* Sonuç */}
            <section className="border-b border-cizgi">
              <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <Reveal>
                  <p className="etiket text-zinc-500">Sonuç</p>
                  {r.sonuc ? (
                    <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-300">
                      {r.sonuc}
                    </p>
                  ) : (
                    <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                      Buraya bir rakam yazmadık. Çalışma sürüyor; ölçüm
                      tamamlandığında randevu ve yorum sayıları bu bölüme
                      eklenecek. Doğrulanmamış bir artışı referans diye
                      yazmak, bu sayfanın anlamını bozardı.
                    </p>
                  )}
                </Reveal>
              </div>
            </section>
          </article>
        ))}

        {/* Görüşme */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <Reveal>
              <h2 className="max-w-2xl text-2xl font-bold tracking-[-0.025em] text-balance sm:text-3xl">
                Kendi işinizde aynı haritayı çıkaralım mı?
              </h2>
              <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
                Önce nerede durduğunuza bakarız; hangi kanalın eksik, hangisinin
                yanlış kurulduğu genelde ilk görüşmede ortaya çıkar.
              </p>
              <Link
                href="/#gorusme"
                className="mt-8 inline-flex rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
              >
                Görüşme ayarla
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
