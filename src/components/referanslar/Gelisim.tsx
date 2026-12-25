import Reveal from "@/components/Reveal";
import { vitrinFirmasi, type VitrinSonuc } from "@/data/vitrin";

/**
 * "Ne yaptık, ne değişti, sırada ne var." Veri panelden gelir
 * (bkz. src/data/vitrin.ts); burada metin ya da rakam yazılmaz.
 *
 * Kontrol günü yerine ay gösteriliyor: gün bir hafta kayınca sayfa
 * bayatlamış görünmesin. İşletme izinli veride yoksa bölüm çizilmez.
 */

const ay = new Intl.DateTimeFormat("tr-TR", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const sayi = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

function ayYaz(tarih: string) {
  return ay.format(new Date(tarih));
}

function Sonuc({ s }: { s: VitrinSonuc }) {
  return (
    <li className="border-t border-hat py-4 first:border-t-0 first:pt-0 last:pb-0">
      <p className="text-[16px] text-soluk">{s.gosterge}</p>
      <p className="mt-1 text-3xl font-bold tabular-nums tracking-[-0.02em]">
        {s.once !== null && (
          <>
            <span className="text-soluk">{sayi.format(s.once)}</span>
            <span aria-hidden="true" className="px-2 text-soluk">
              →
            </span>
            <span className="sr-only"> iken </span>
          </>
        )}
        {sayi.format(s.sonra)}
        <span className="ml-2 text-[16px] font-medium text-soluk">
          {s.birim}
        </span>
      </p>
      <p className="mt-1.5 text-[16px] text-soluk">
        {s.once_tarih && `${ayYaz(s.once_tarih)} – `}
        {ayYaz(s.sonra_tarih)}
        {s.sonuc === "yaramadi" && " · işe yaramadı"}
      </p>
    </li>
  );
}

export default async function Gelisim({ id }: { id: string }) {
  const firma = await vitrinFirmasi(id);
  if (!firma) return null;

  const kart = "h-full rounded-xl border bg-kagit p-5 sm:p-6";

  return (
    <section className="border-b border-hat">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <h3 className="max-w-2xl baslik text-[1.75rem] sm:text-4xl">
            Ne yaptık, ne değişti, sırada ne var
          </h3>
        </Reveal>
        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          <Reveal>
            <div className={`${kart} border-hat`}>
              <h4 className="font-semibold text-cam">Ne yaptık</h4>
              <ul className="mt-5 space-y-4">
                {firma.yapilanlar.map((y) => (
                  <li key={y.baslik}>
                    <p className="font-semibold leading-6 tracking-[-0.01em]">
                      {y.baslik}
                    </p>
                    <p className="mt-0.5 text-[16px] text-soluk">
                      {ayYaz(y.baslangic)} · {y.durum}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className={`${kart} border-cam`}>
              <h4 className="font-semibold text-cam">Ne değişti</h4>
              {firma.sonuclar.length > 0 ? (
                <ul className="mt-5">
                  {firma.sonuclar.map((s) => (
                    <Sonuc key={`${s.gosterge}-${s.sonra_tarih}`} s={s} />
                  ))}
                </ul>
              ) : (
                <>
                  <p className="mt-5 font-semibold leading-6 tracking-[-0.01em]">
                    Ölçüm sürüyor
                  </p>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-soluk">
                    Rakam, ölçüm kesinleşince ve işletme sahibi izin verince buraya
                    yazılır. İşe yaramayan iş de yazılır.
                  </p>
                </>
              )}
            </div>
          </Reveal>

          {firma.siradaki.length > 0 && (
            <Reveal delayMs={120}>
              <div className={`${kart} border-hat`}>
                <h4 className="font-semibold">Sırada ne var</h4>
                <ul className="mt-5 space-y-4">
                  {firma.siradaki.map((s) => (
                    <li key={s.baslik}>
                      <p className="font-semibold leading-6 tracking-[-0.01em]">
                        {s.olcu}
                      </p>
                      <p className="mt-0.5 text-[16px] text-soluk">
                        {s.baslik} · ölçüm {ayYaz(s.kontrol)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
