import { ImageResponse } from "next/og";

// Link paylaşıldığında görünen kart (WhatsApp, X, LinkedIn…).
// Statik dosya değil: next/og ile build zamanında üretilip önbelleğe
// alınıyor. Projede hiç raster görsel yok, bu da o desenle tutarlı.
export const alt =
  "Dijital Şirketim: reklamdan önce teşhis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#06352d",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#bfe9d9" />
            <path
              d="M5 17.5h5.2l2.6-8 5 14 2.8-6H27"
              fill="none"
              stroke="#06352d"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ display: "flex", fontSize: 34, color: "#ffffff" }}>
            Dijital Şirketim
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 120,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.035em",
            color: "#ffffff",
            maxWidth: 940,
          }}
        >
          Reklamdan önce teşhis.
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            lineHeight: 1.4,
            color: "#bfe9d9",
            maxWidth: 900,
          }}
        >
          İşletmenizin müşteriyi nerede kaybettiğini sayılarla buluyoruz.
        </div>
      </div>
    ),
    size,
  );
}
