import Reveal from "@/components/Reveal";
import type { ReferansMadde } from "@/data/referanslar";

/**
 * Müşteriyi geri getiren döngü: halka üstünde numaralı noktalar,
 * yanında aynı numaralarla kısa liste.
 */
export default function Dongu({ adimlar }: { adimlar: ReferansMadde[] }) {
  const R = 150;
  return (
    <div className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
      <svg
        viewBox="0 0 400 400"
        className="mx-auto w-full max-w-[440px]"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r={R} fill="none" stroke="#e8e8ed" strokeWidth="26" />
        <circle
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="#0c1930"
          strokeWidth="26"
          strokeDasharray={`46 ${2 * Math.PI * R - 46}`}
          strokeLinecap="round"
          className="dongu-iz"
        />
        {adimlar.map((a, i) => {
          const aci = (i / adimlar.length) * 2 * Math.PI - Math.PI / 2;
          const x = Math.round(200 + Math.cos(aci) * R);
          const y = Math.round(200 + Math.sin(aci) * R);
          return (
            <g key={a.baslik}>
              <circle cx={x} cy={y} r="33" fill="#0c1930" stroke="#fff" strokeWidth="7" />
              <text
                x={x}
                y={y + 9}
                textAnchor="middle"
                fontSize="25"
                fontWeight="650"
                fill="#fff"
              >
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <div>
        <Reveal>
          <h3 className="baslik text-[2.4rem] sm:text-[4rem]">
            Geleni geri çağıran düzen.
          </h3>
        </Reveal>
        <ol className="mt-8">
          {adimlar.map((a, i) => (
            <li
              key={a.baslik}
              className="flex gap-5 border-t border-hat py-4 text-[19px] sm:text-[21px]"
            >
              <span className="w-5 flex-none font-semibold tabular-nums text-soluk">
                {i + 1}
              </span>
              <span className="font-medium tracking-[-0.015em]">{a.baslik}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
