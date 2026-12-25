import Link from "next/link";
import type { ReactNode } from "react";
import {
  evreBul,
  gun,
  olcumlerOf,
  siradaki,
  sorular,
  type Firma,
  type Veri,
} from "@/lib/doktor/kurallar";
import { Ikon } from "./ikon";

/**
 * Firmanın büyüme yolundaki yeri. Hesap `kurallar.ts`'den gelir, burada
 * yalnızca çizilir.
 */

const YER: Record<string, readonly [yol: string, etiket: string]> = {
  alan: ["/teshis", "Kontrolü yaz"],
  temel: ["/teshis", "Kontrolü yaz"],
  teshis: ["/teshis", "Teşhisi aç"],
  puan: ["/teshis", "Teşhisi aç"],
  olcum_sayisi: ["/olcum", "Ölçüm yaz"],
  olcum: ["/olcum", "Ölçüm yaz"],
  seri: ["/olcum", "Ölçüm yaz"],
  kapanan_is: ["#isler", "İşlere git"],
  bag: ["#bag", "Ne söyleyeceğime bak"],
  kapat: ["/olcum", "Ölçüm yaz"],
  bayat: ["/olcum", "Ölçüm yaz"],
  oneri: ["/is", "İş aç"],
};

export function durumBul(v: Veri, f: Firma) {
  const evre = evreBul(v, f.id);
  const adim = siradaki(v, f.id);
  const isler = evre.olcut.map((o) => ({
    metin: o.is,
    tamam: !evre.eksik.includes(o.is),
    // Güven o basamağa gelmeden sorulmaz.
    kilit: evre.sonra.includes(o.is) ? (o.basamak ?? null) : null,
    // Yarım kalan sayılabilir işte nereye gelindiği de görünsün.
    sayac:
      o.tur === "teshis"
        ? `${Object.keys(f.teshis.cevaplar).length}/${sorular(v).length} soru`
        : o.tur === "olcum_sayisi"
          ? `${new Set(olcumlerOf(v, f.id).map((x) => x.gosterge)).size} sayı yazıldı`
          : null,
  }));
  const biten = isler.filter((i) => i.tamam).length;
  const olcut = evre.olcut.find((o) => o.is === adim.metin);
  const [yol, etiket] = YER[olcut?.tur ?? adim.tur] ?? YER.teshis;
  const acik = (v.isler[f.id] ?? [])
    .filter((i) => i.sonuc === "acik")
    .sort((a, b) => (a.kontrol < b.kontrol ? -1 : 1));
  return {
    evre,
    isler,
    biten,
    adim,
    adimYeri: { href: `/panel/${f.id}${yol}`, etiket },
    acik,
    kalan: acik[0] ? gun(acik[0].kontrol) - gun(v.bugun) : null,
    oran: isler.length ? biten / isler.length : 1,
  };
}

export type Durum = ReturnType<typeof durumBul>;

/** Kontrol gününe kalan süre, insan diliyle. */
export const kalanYaz = (n: number) =>
  n < 0 ? `${-n} gün geçti` : n === 0 ? "bugün" : `${n} gün kaldı`;

/** Altı bölmeli yol; ışıklı nokta firmanın durduğu yer. */
function Serit({ no, oran, adet }: { no: number; oran: number; adet: number }) {
  const yer = ((no - 1 + oran) / adet) * 100;
  return (
    <span className="relative block" aria-hidden="true">
      <span className="flex gap-1.5">
        {Array.from({ length: adet }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 flex-1 overflow-hidden rounded-full ${
              i === no - 1 ? "bg-white/25" : "bg-white/10"
            }`}
          >
            <span
              className="block h-full rounded-full bg-white"
              style={{
                width:
                  i < no - 1 ? "100%" : i === no - 1 ? `${oran * 100}%` : 0,
              }}
            />
          </span>
        ))}
      </span>
      <span
        className="absolute top-1/2 size-5 -translate-1/2 rounded-full bg-white shadow-[0_0_0_5px_rgb(255_255_255/0.14),0_0_24px_6px_rgb(196_203_217/0.55)]"
        style={{ left: `clamp(0.625rem, ${yer}%, calc(100% - 0.625rem))` }}
      />
    </span>
  );
}

/** Bütün firmalar aynı yolda, alt alta: kim nerede, tek bakışta. */
export function Harita({
  v,
  satirlar,
}: {
  v: Veri;
  satirlar: { f: Firma; d: Durum }[];
}) {
  const evreler = v.bilgi.evreler;
  const dolu = new Set(satirlar.map(({ d }) => d.evre.no));
  return (
    <section className="rounded-3xl bg-[linear-gradient(160deg,#1f3259,#0a1429_62%)] p-5 text-white sm:p-8">
      <h2 className="text-xl font-semibold tracking-[-0.02em]">Kim nerede?</h2>
      <div className="mt-6 hidden grid-cols-[12rem_1fr] gap-x-8 sm:grid">
        <ol className="col-start-2 flex gap-1.5">
          {evreler.map((e) => (
            <li
              key={e.no}
              className={`flex-1 text-sm ${dolu.has(e.no) ? "font-semibold text-white" : "text-ay/70"}`}
            >
              <span className="block text-xs font-normal text-ay/70">
                {e.no}
              </span>
              {e.ad}
            </li>
          ))}
        </ol>
      </div>
      <ul className="mt-1 sm:mt-3">
        {satirlar.map(({ f, d }) => (
          <li
            key={f.id}
            className="border-t border-white/10 first:border-0 sm:first:border-t"
          >
            <Link
              href={`/panel/${f.id}`}
              className="group block py-5 sm:grid sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-x-8"
            >
              <span className="mb-4 flex min-w-0 items-baseline justify-between gap-4 sm:mb-0 sm:block">
                <span className="min-w-0 break-words font-semibold group-hover:underline group-hover:underline-offset-4">
                  {f.ad}
                </span>
                <span className="shrink-0 text-sm text-ay sm:mt-0.5 sm:block">
                  {d.evre.no}. evre
                  <span className="sm:hidden">: {d.evre.ad}</span>
                  <span className="hidden sm:inline">
                    {d.isler.length > 0 &&
                      `, ${d.biten}/${d.isler.length} iş tamam`}
                  </span>
                </span>
              </span>
              <Serit no={d.evre.no} oran={d.oran} adet={evreler.length} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Tek firmanın yolu, evre adlarıyla. */
export function Yol({ v, d }: { v: Veri; d: Durum }) {
  const evreler = v.bilgi.evreler;
  const sonraki = evreler.find((e) => e.no === d.evre.no + 1);
  const kaldi = d.isler.length - d.biten;
  return (
    <section className="rounded-3xl bg-[linear-gradient(160deg,#1f3259,#0a1429_62%)] p-5 text-white sm:p-8">
      <p className="text-sm text-ay">{d.evre.no}. evre</p>
      <h2 className="mt-1 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
        {d.evre.ad}
      </h2>
      <p className="mt-2 text-ay">{d.evre.anlam}</p>
      <div className="mt-8">
        <Serit no={d.evre.no} oran={d.oran} adet={evreler.length} />
        <ol className="mt-4 hidden gap-1.5 sm:flex">
          {evreler.map((e) => (
            <li
              key={e.no}
              aria-current={e.no === d.evre.no ? "step" : undefined}
              className={`flex-1 text-sm ${e.no === d.evre.no ? "font-semibold" : "text-ay/70"}`}
            >
              {e.ad}
            </li>
          ))}
        </ol>
      </div>
      {sonraki && kaldi > 0 && (
        <p className="mt-5 text-sm text-ay sm:mt-6">
          Sıradaki evre {sonraki.ad}. Geçmek için {kaldi} iş kaldı.
        </p>
      )}
    </section>
  );
}

/** Dolan halka: bir işin ne kadarı bitti. Logonun halkasıyla aynı dil. */
export function Halka({
  biten,
  toplam,
  className = "size-20",
  children,
}: {
  biten: number;
  toplam: number;
  className?: string;
  children?: ReactNode;
}) {
  const oran = toplam ? biten / toplam : 1;
  return (
    <span className={`relative grid flex-none place-items-center ${className}`}>
      <svg
        viewBox="0 0 80 80"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          strokeWidth="9"
          className="stroke-black/[0.07]"
        />
        {oran > 0 && (
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${oran * 100} 100`}
            className="stroke-gece-acik"
          />
        )}
      </svg>
      <span className="relative font-semibold tabular-nums">
        {children ?? (toplam ? `${biten}/${toplam}` : "Tam")}
      </span>
    </span>
  );
}

/** Bu evrenin işleri: biten işaretli, sıradaki öne çıkmış. */
export function Yapilacaklar({ d }: { d: Durum }) {
  const listede = d.isler.some((i) => i.metin === d.adim.metin);
  const satirlar = [
    ...(listede
      ? []
      : [{ metin: d.adim.metin, tamam: false, sayac: null, kilit: null }]),
    // Biten en üstte, sıradaki hemen altında: okuma yönü yolun yönü.
    ...d.isler.filter((i) => i.tamam),
    ...d.isler.filter((i) => !i.tamam),
  ];
  return (
    <ul className="space-y-1">
      {satirlar.map((i) => {
        const simdi = i.metin === d.adim.metin;
        return (
          <li
            key={i.metin}
            className={`flex gap-3 rounded-2xl ${simdi ? "bg-gumus p-4" : "px-4 py-2.5"}`}
          >
            <span
              className={`mt-0.5 grid size-5 flex-none place-items-center rounded-full ${
                i.tamam
                  ? "bg-gece-acik text-white"
                  : simdi
                    ? "border-[5px] border-gece-acik bg-white"
                    : "border-2 border-hat"
              }`}
            >
              {i.tamam && (
                <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                  <path
                    d="M2.5 6.3 5 8.7l4.5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <span className="sr-only">
                {i.tamam ? "Tamam" : simdi ? "Sıradaki" : "Bekliyor"}
              </span>
            </span>
            <div className="min-w-0 flex-1">
              {simdi && (
                <p className="mb-0.5 text-sm font-medium text-gece-acik">
                  Sıradaki adım
                </p>
              )}
              <p
                className={
                  simdi
                    ? "font-semibold leading-snug"
                    : "leading-snug text-soluk"
                }
              >
                {i.metin}
              </p>
              {i.kilit && (
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-soluk">
                  <Ikon ad="lock" className="size-4" />
                  Güven {i.kilit}. basamağa gelince sorulur
                </p>
              )}
              {i.sayac && !i.kilit && (
                <p className="mt-0.5 text-sm text-soluk">{i.sayac}</p>
              )}
              {simdi && (
                <Link
                  href={d.adimYeri.href}
                  className="mt-3 inline-flex min-h-11 items-center rounded-full bg-gece px-5 text-sm font-semibold text-white transition-colors hover:bg-gece-acik"
                >
                  {d.adimYeri.etiket}
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
