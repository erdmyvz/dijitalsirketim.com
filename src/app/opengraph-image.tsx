import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link paylaşıldığında görünen kart (WhatsApp, X, LinkedIn…).
// next/og ile build zamanında üretilip önbelleğe alınıyor.
export const alt = "Dijital Şirketim: işletmenizin bütün işi tek noktada";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const varlik = (ad: string) =>
  readFile(join(process.cwd(), "src/paylasim", ad));

export default async function Image() {
  const [zemin, kalin, normal] = await Promise.all([
    varlik("zemin.jpg"),
    varlik("Inter-Bold.ttf"),
    varlik("Inter-Regular.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000b1f",
          color: "#ffffff",
          fontFamily: "Inter",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${zemin.toString("base64")}`}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", left: 0, top: 0 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 700,
            paddingLeft: 76,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            <div>İşletmenizin</div>
            <div>bütün işi</div>
            <div>tek noktada.</div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              fontSize: 30,
              color: "#c4cbd9",
            }}
          >
            Dijital Şirketim
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: kalin, weight: 700 },
        { name: "Inter", data: normal, weight: 400 },
      ],
    },
  );
}
