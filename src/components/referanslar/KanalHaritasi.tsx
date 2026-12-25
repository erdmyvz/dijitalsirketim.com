import type { Referans } from "@/data/referanslar";

/**
 * Merkezde marka, çevresinde müşterinin geldiği kanallar. Oklar hep
 * içeri bakar: anlatılmak istenen şey, trafiğin birçok kanaldan tek
 * markaya akması.
 *
 * Şema SVG olarak kodla çiziliyor, ekran görüntüsü yapıştırılmıyor —
 * metin seçilebiliyor ve ölçeklenince bozulmuyor (bkz. Ekranlar.tsx).
 *
 * Dar ekranda şema küçültülmez, GİZLENİR: 1160 birimlik bir çizimi
 * 375 px'e sıkıştırmak okunmaz hale getirir. Mobilde aynı içerik
 * dikey kartlar olarak veriliyor; iki düzen de aynı veriyi okuyor,
 * metin iki yere ayrı ayrı yazılmıyor.
 *
 * KONUMLAR beş kanal için yazıldı. Veride daha fazlası olursa şemaya
 * ilk beşi girer; mobil liste hepsini gösterir.
 */

const KUTU_EN = 300;
const KUTU_BOY = 128;

/** Kutunun sol üst köşesi ve okun kutudan çıktığı nokta. */
const KONUMLAR = [
  { x: 430, y: 8, okdan: [580, 128], oka: [580, 218] },
  { x: 20, y: 190, okdan: [320, 280], oka: [479, 304] },
  { x: 840, y: 190, okdan: [840, 280], oka: [681, 304] },
  { x: 20, y: 440, okdan: [320, 470], oka: [492, 372] },
  { x: 840, y: 440, okdan: [840, 470], oka: [668, 372] },
] as const;

export default function KanalHaritasi({ referans }: { referans: Referans }) {
  const kanallar = referans.kanallar;

  return (
    <>
      {/* Masaüstü: şema */}
      <svg
        viewBox="0 0 1160 580"
        className="hidden w-full md:block"
        role="img"
        aria-label={`${referans.isletme} için kurulan kanallar: ${kanallar
          .map((k) => k.ad)
          .join(", ")}. Hepsi tek markaya yönleniyor.`}
      >
        <defs>
          <marker
            id="referans-ok"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#0a5c4d" />
          </marker>
        </defs>

        {kanallar.slice(0, KONUMLAR.length).map((kanal, i) => {
          const k = KONUMLAR[i];
          return (
            <line
              key={`ok-${kanal.id}`}
              x1={k.okdan[0]}
              y1={k.okdan[1]}
              x2={k.oka[0]}
              y2={k.oka[1]}
              stroke="#0a5c4d"
              strokeWidth="2"
              markerEnd="url(#referans-ok)"
            />
          );
        })}
        <circle
          cx="580"
          cy="320"
          r="92"
          fill="#0a5c4d"
          stroke="#0a5c4d"
          strokeWidth="2"
        />
        <text
          x="580"
          y="300"
          textAnchor="middle"
          fill="#bfe9d9"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2"
        >
          MARKA
        </text>
        <text
          x="580"
          y="325"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="16"
          fontWeight="700"
        >
          {referans.isletme.split(" ")[0]}
        </text>
        <text
          x="580"
          y="345"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="16"
          fontWeight="700"
        >
          {referans.isletme.split(" ").slice(1).join(" ")}
        </text>
        <text
          x="580"
          y="367"
          textAnchor="middle"
          fill="#bfe9d9"
          fontSize="11"
        >
          tek vitrin, tek ses
        </text>

        {kanallar.slice(0, KONUMLAR.length).map((kanal, i) => {
          const k = KONUMLAR[i];
          return (
            <g key={kanal.id}>
              <rect
                x={k.x}
                y={k.y}
                width={KUTU_EN}
                height={KUTU_BOY}
                rx="16"
                fill="#ffffff"
                stroke="#c9d9d3"
              />
              <text
                x={k.x + 20}
                y={k.y + 32}
                fill="#0c241e"
                fontSize="15.5"
                fontWeight="700"
              >
                {kanal.ad}
              </text>
              <text
                x={k.x + 20}
                y={k.y + 51}
                fill="#0a5c4d"
                fontSize="11.5"
                fontWeight="600"
              >
                {kanal.alt}
              </text>
              {kanal.maddeler.slice(0, 3).map((madde, j) => (
                <text
                  key={madde}
                  x={k.x + 20}
                  y={k.y + 74 + j * 19}
                  fill="#48605a"
                  fontSize="12.5"
                >
                  • {madde}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      {/* Mobil: aynı içerik, dikey */}
      <div className="md:hidden">
        <div className="rounded-xl border border-cam bg-sis p-5 text-center">
          <p className="text-[15px] text-soluk">Marka</p>
          <p className="mt-2 text-lg font-bold">{referans.isletme}</p>
          <p className="mt-1 text-[16px] text-soluk">tek vitrin, tek ses</p>
          <p className="mt-3 text-[16px] text-soluk">
            Aşağıdaki kanalların hepsi buraya yönleniyor.
          </p>
        </div>

        <ul className="mt-4 grid gap-3">
          {kanallar.map((kanal) => (
            <li
              key={kanal.id}
              className="rounded-xl border border-hat bg-kagit p-5"
            >
              <h4 className="font-semibold tracking-[-0.01em]">{kanal.ad}</h4>
              <p className="mt-1 text-[15px] font-medium text-cam">
                {kanal.alt}
              </p>
              <ul className="mt-3 grid gap-1.5">
                {kanal.maddeler.map((madde) => (
                  <li key={madde} className="text-[16px] leading-relaxed text-soluk">
                    • {madde}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
