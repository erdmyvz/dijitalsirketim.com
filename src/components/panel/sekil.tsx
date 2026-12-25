import type { CSSProperties, ReactNode } from "react";
import type { Dugum } from "@/lib/doktor/ogren";
import { IcIkon, Ikon } from "./ikon";

/**
 * Haritanın üç şekli. Her dal kendi şeklini taşır ki yeri akılda
 * kalsın: bağ merdivendir, büyüme büyüyen dairelerdir, kalanı halkadır.
 * Şekiller süstür; aynı bağlantılar yanlarındaki listede de vardır.
 */
type Parca = Pick<Dugum, "ad" | "ikon"> & { href: string; oran: number };
type SekilProps = { parcalar: Parca[]; secili?: number; merkez?: ReactNode };

const nokta = (aci: number, r: number) => {
  const a = ((aci - 90) * Math.PI) / 180;
  // Sunucu ve tarayıcı aynı metni üretsin diye yuvarlanır.
  return [50 + r * Math.cos(a), 50 + r * Math.sin(a)].map(
    (n) => Math.round(n * 1000) / 1000,
  );
};
const yay = (bas: number, son: number, r: number) => {
  const [x1, y1] = nokta(bas, r);
  const [x2, y2] = nokta(son, r);
  return `M${x1} ${y1}A${r} ${r} 0 ${son - bas > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};

function HalkaSekli({ parcalar, secili, merkez }: SekilProps) {
  const R = 40;
  const KALIN = 16;
  const pay = 360 / parcalar.length;
  // Yuvarlak uçlar yayı iki yandan uzatır; aralık ona göre açılır.
  const bosluk = parcalar.length === 1 ? 0 : 27;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-80">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0"
        aria-hidden="true"
      >
        {parcalar.map((p, i) => {
          const bas = i * pay + bosluk / 2;
          const son = (i + 1) * pay - bosluk / 2 - (bosluk ? 0 : 0.01);
          const [x, y] = nokta((bas + son) / 2, R);
          const acik = secili === undefined ? p.oran >= 1 : i === secili;
          return (
            <a key={p.href} href={p.href} tabIndex={-1} className="group">
              <path
                d={yay(bas, son, R)}
                fill="none"
                strokeWidth={KALIN}
                strokeLinecap="round"
                className={`stroke-white transition-opacity ${
                  acik ? "" : "opacity-(--koyu) group-hover:opacity-35"
                }`}
                style={
                  // Bilinen kısım arttıkça dilim aydınlanır.
                  {
                    "--koyu": 0.12 + (secili === undefined ? p.oran : 0) * 0.4,
                  } as CSSProperties
                }
              />
              <g className={acik ? "text-gece" : "text-white"}>
                <IcIkon ad={p.ikon} x={x} y={y} boy={8.5} />
              </g>
            </a>
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-[27%] grid place-items-center text-center">
        {merkez}
      </div>
    </div>
  );
}

function MerdivenSekli({ parcalar, secili }: SekilProps) {
  return (
    <div
      className="flex h-56 items-end gap-1.5 sm:h-72 sm:gap-2"
      aria-hidden="true"
    >
      {parcalar.map((p, i) => {
        const simdi = i === secili;
        const gecti = secili === undefined ? p.oran >= 1 : i < secili;
        return (
          <a
            key={p.href}
            href={p.href}
            tabIndex={-1}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            {simdi && (
              <span className="size-5 rounded-full bg-white shadow-[0_0_0_5px_rgb(255_255_255/0.14),0_0_24px_6px_rgb(196_203_217/0.55)]" />
            )}
            <span
              className={`flex w-full flex-col items-center rounded-xl pt-3 transition-colors ${
                simdi
                  ? "bg-white text-gece"
                  : gecti
                    ? "bg-white/40 text-white"
                    : "bg-white/12 text-white hover:bg-white/25"
              }`}
              style={{ height: `${24 + (i * 62) / (parcalar.length - 1)}%` }}
            >
              <Ikon ad={p.ikon} className="size-5 sm:size-6" />
            </span>
          </a>
        );
      })}
    </div>
  );
}

function BuyumeSekli({ parcalar, secili }: SekilProps) {
  // Daireler soldan sağa büyür, hepsi aynı yere basar.
  const r = parcalar.map((_, i) => 7 + i * 2.6);
  const bosluk = 3;
  const en = r.reduce((t, x) => t + x * 2 + bosluk, -bosluk);
  const taban = r.at(-1)! * 2;
  const solda = r.map((_, i) =>
    r.slice(0, i).reduce((t, x) => t + x * 2 + bosluk, 0),
  );
  return (
    <svg
      viewBox={`0 0 ${en} ${taban}`}
      className="w-full overflow-visible"
      aria-hidden="true"
    >
      {parcalar.map((p, i) => {
        const cx = solda[i] + r[i];
        const cy = taban - r[i];
        const acik = secili === undefined ? p.oran >= 1 : i === secili;
        return (
          <a key={p.href} href={p.href} tabIndex={-1} className="group">
            <circle
              cx={cx}
              cy={cy}
              r={r[i]}
              className={`transition-[fill] ${
                acik ? "fill-white" : "fill-white/12 group-hover:fill-white/25"
              }`}
            />
            <g className={acik ? "text-gece" : "text-white"}>
              <IcIkon ad={p.ikon} x={cx} y={cy} boy={r[i]} />
            </g>
          </a>
        );
      })}
    </svg>
  );
}

export function Sekil({ dal, ...p }: SekilProps & { dal?: string }) {
  if (dal === "bag-kur") return <MerdivenSekli {...p} />;
  if (dal === "buyut") return <BuyumeSekli {...p} />;
  return <HalkaSekli {...p} />;
}
