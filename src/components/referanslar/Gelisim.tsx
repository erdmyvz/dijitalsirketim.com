import Reveal from "@/components/Reveal";
import { vitrinFirmasi, type VitrinSonuc } from "@/data/vitrin";

/**
 * "Ne yaptık, ne değişti, sırada ne var." Veri Büyüyen Sistem'den gelir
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
    <li>
      <p className="text-[17px] text-soluk">{s.gosterge}</p>
      <p className="mt-1 text-[2.75rem] font-semibold leading-none tabular-nums tracking-[-0.03em]">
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
        <span className="ml-2 text-[17px] font-medium text-soluk">
          {s.birim}
        </span>
      </p>
      <p className="mt-2 text-[15px] text-soluk">
        {s.once_tarih && `${ayYaz(s.once_tarih)} – `}
        {ayYaz(s.sonra_tarih)}
        {s.sonuc === "yaramadi" && " · işe yaramadı"}
      </p>
    </li>
  );
}

function Satir({ ad, alt }: { ad: string; alt: string }) {
  return (
    <li className="border-t border-hat py-4 last:pb-0">
      <p className="text-[19px] font-medium leading-6 tracking-[-0.015em]">
        {ad}
      </p>
      <p className="mt-1 text-[15px] text-soluk">{alt}</p>
    </li>
  );
}

const KART = "rounded-[28px] bg-kagit p-7";
const BASLIK = "text-[23px] font-semibold tracking-[-0.025em]";

export default async function Gelisim({ id }: { id: string }) {
  const firma = await vitrinFirmasi(id);
  if (!firma) return null;

  return (
    <section className="bg-gumus py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal>
          <h3 className="baslik text-center text-[2.4rem] sm:text-[4rem]">
            Bugün neredeyiz?
          </h3>
        </Reveal>
        <div className="mt-14 grid gap-3 sm:gap-5 lg:grid-cols-3">
          <div className={KART}>
            <h4 className={BASLIK}>Yaptık</h4>
            <ul className="mt-5">
              {firma.yapilanlar.map((y) => (
                <Satir
                  key={y.baslik}
                  ad={y.baslik}
                  alt={`${ayYaz(y.baslangic)}, ${y.durum}`}
                />
              ))}
            </ul>
          </div>
          <div className={`${KART} flex flex-col`}>
            <h4 className={BASLIK}>Değişti</h4>
            {firma.sonuclar.length > 0 ? (
              <ul className="mt-5 grid gap-7">
                {firma.sonuclar.map((s) => (
                  <Sonuc key={`${s.gosterge}-${s.sonra_tarih}`} s={s} />
                ))}
              </ul>
            ) : (
              <p className="mt-auto pt-10">
                <span className="baslik block text-[2.5rem]">
                  Ölçüm sürüyor
                </span>
                <span className="mt-3 block text-[17px] leading-relaxed text-soluk">
                  Rakamı, ölçüm bitince ve işletme sahibi izin verince
                  yazıyoruz.
                </span>
              </p>
            )}
          </div>
          {firma.siradaki.length > 0 && (
            <div className={KART}>
              <h4 className={BASLIK}>Sırada</h4>
              <ul className="mt-5">
                {firma.siradaki.map((s) => (
                  <Satir
                    key={s.baslik}
                    ad={s.olcu}
                    alt={`Ölçüm ${ayYaz(s.kontrol)}`}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
