"use client";

import { useRef, useState } from "react";
import type { Durak, Surec } from "@/lib/doktor/ogren";
import { Ikon } from "./ikon";
import Kopyala from "./Kopyala";

/**
 * Müşteri yolculuğu: tepeye çıkan tek yol. Büyük daireler durak,
 * aralarındaki küçük noktalar hamledir; seçilen durak altta açılır.
 */

/** i. durağın yeri, yüzde olarak. Son nokta (i = n) tepedeki bayraktır. */
const yer = (i: number, n: number) => ({
  x: 12 + (i * 80) / n,
  y: 74 - (i * 60) / n,
});
/** Hamleler iki durağın ortasında, dairelere değmeden sıralanır. */
const hamleYeri = (i: number, j: number, adet: number, n: number) =>
  yer(i + 0.36 + (adet > 1 ? (j * 0.28) / (adet - 1) : 0.14), n);

function Tirmanis({
  duraklar,
  secili,
  sec,
}: {
  duraklar: Durak[];
  secili: number;
  sec: (i: number) => void;
}) {
  const n = duraklar.length;
  const sirt = Array.from({ length: n + 1 }, (_, i) => yer(i, n));
  const tepe = sirt[n];
  const cizgi = sirt.map((p) => `L${p.x} ${p.y}`).join("");
  return (
    <div className="relative -mx-5 -mb-5 h-64 sm:-mx-8 sm:-mb-8 sm:h-88">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <path
          d="M30 100 58 34 70 52 84 6 100 40V100Z"
          className="fill-white/4"
        />
        <path d={`M0 100V84${cizgi}L100 30V100Z`} className="fill-white/8" />
      </svg>
      {duraklar.flatMap((d, i) =>
        d.hamleler.map((h, j) => {
          const p = hamleYeri(i, j, d.hamleler.length, n);
          return (
            <span
              key={`${d.id}-${h.ad}`}
              aria-hidden="true"
              className={`absolute -translate-1/2 rounded-full transition-all ${
                i === secili
                  ? "size-2 bg-white sm:size-3"
                  : i < secili
                    ? "size-1.5 bg-ay sm:size-2"
                    : "size-1.5 bg-white/30 sm:size-2"
              }`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            />
          );
        }),
      )}
      <span
        aria-hidden="true"
        className="absolute -translate-x-1/5 -translate-y-full text-white"
        style={{ left: `${tepe.x}%`, top: `${tepe.y}%` }}
      >
        <Ikon ad="flag" className="size-6 sm:size-9" />
      </span>
      {duraklar.map((d, i) => {
        const p = yer(i, n);
        return (
          <button
            key={d.id}
            type="button"
            aria-pressed={i === secili}
            onClick={() => sec(i)}
            className="group absolute flex -translate-x-1/2 -translate-y-5.5 flex-col items-center gap-1 rounded-2xl outline-offset-4 outline-white sm:-translate-y-8 sm:gap-2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <span
              className={`grid size-11 place-items-center rounded-full transition-colors sm:size-16 ${
                i === secili
                  ? "bg-white text-gece shadow-[0_0_0_5px_rgb(255_255_255/0.14),0_0_30px_8px_rgb(196_203_217/0.4)]"
                  : i < secili
                    ? "bg-ay text-gece"
                    : "bg-gece-acik text-white ring-1 ring-white/30 group-hover:bg-[#31497c]"
              }`}
            >
              <Ikon ad={d.ikon} className="size-5 sm:size-7" />
            </span>
            <span
              className={`text-[13px] font-semibold sm:text-base ${
                i === secili ? "text-white" : "text-ay"
              }`}
            >
              {d.ad}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const CEVAP = [
  ["evet", "check", "bg-gece text-white", "bg-white text-gece"],
  ["belki", "hourglass", "bg-gumus", "bg-kagit text-gece"],
  ["hayir", "x", "bg-gumus", "bg-kagit text-gece"],
] as const;

export default function Yolculuk({ surec }: { surec: Surec }) {
  const [secili, setSecili] = useState(0);
  const durakBasi = useRef<HTMLHeadingElement>(null);
  const d = surec.duraklar[secili];
  const sonraki = surec.duraklar[secili + 1];

  return (
    <>
      <section className="overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#1f3259,#0a1429_62%)] p-5 text-white sm:p-8">
        <h1 className="max-w-xl text-3xl text-balance font-semibold tracking-[-0.03em] sm:text-4xl">
          {surec.baslik}
        </h1>
        <p className="mt-2 max-w-xl text-ay">{surec.alt}</p>
        <Tirmanis duraklar={surec.duraklar} secili={secili} sec={setSecili} />
      </section>

      <section className="rounded-3xl bg-kagit p-5 sm:p-8">
        <h2
          ref={durakBasi}
          tabIndex={-1}
          className="scroll-mt-6 text-3xl font-semibold tracking-[-0.03em] outline-none"
        >
          {secili + 1}. {d.ad}
        </h2>
        <p className="mt-1.5 text-lg text-soluk">{d.amac}</p>

        <ol className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {d.hamleler.map((h) => (
            <li key={h.ad} className="flex flex-col rounded-2xl bg-gumus p-5">
              <span className="flex items-center gap-3">
                <span className="grid size-11 flex-none place-items-center rounded-full bg-gece text-white">
                  <Ikon ad={h.ikon} className="size-5.5" />
                </span>
                <span className="text-lg font-semibold leading-snug">
                  {h.ad}
                </span>
              </span>
              <span className="mt-3 flex-1">{h.yap}</span>
              <span className="mt-4 border-t border-hat pt-3 text-sm text-soluk">
                <b className="font-semibold text-murekkep">Atlarsan:</b>{" "}
                {h.atlarsan}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start gap-3">
          <h3 className="font-semibold">Şöyle söyle</h3>
          <p className="max-w-2xl rounded-3xl rounded-bl-md bg-gece px-5 py-4 text-lg leading-snug text-white">
            {d.soz}
          </p>
          <Kopyala key={d.id} metin={d.soz} />
        </div>

        <h3 className="mt-8 font-semibold">Ne oldu?</h3>
        <ul className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {CEVAP.map(([ad, ikon, kutu, daire]) => (
            <li key={ad} className={`flex gap-4 rounded-2xl p-5 ${kutu}`}>
              <span
                className={`grid size-9 flex-none place-items-center rounded-full ${daire}`}
              >
                <Ikon ad={ikon} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">
                  {d.cevaplar[ad].ad}
                </span>
                <span
                  className={`mt-1 block ${ad === "evet" ? "text-ay" : "text-soluk"}`}
                >
                  {d.cevaplar[ad].yap}
                </span>
              </span>
            </li>
          ))}
        </ul>

        {d.hafta && (
          <>
            <h3 className="mt-8 font-semibold">Bir haftan</h3>
            <ol className="mt-3 grid grid-cols-1 gap-x-3 sm:grid-cols-5">
              {d.hafta.map((g) => (
                <li
                  key={g.gun}
                  className="flex gap-4 border-t border-hat py-3 sm:block"
                >
                  <span className="block w-24 flex-none text-sm font-semibold sm:w-auto">
                    {g.gun}
                  </span>
                  <span className="text-sm text-soluk">{g.is}</span>
                </li>
              ))}
            </ol>
          </>
        )}

        {sonraki && (
          <button
            type="button"
            onClick={() => {
              setSecili(secili + 1);
              durakBasi.current?.focus({ preventScroll: true });
              durakBasi.current?.scrollIntoView({ block: "start" });
            }}
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-gece px-6 font-semibold text-white transition-colors hover:bg-gece-acik"
          >
            Sıradaki durak: {sonraki.ad}
            <span aria-hidden="true">→</span>
          </button>
        )}
      </section>
    </>
  );
}
