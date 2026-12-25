/**
 * Örnek hesap, noktalarla. Her nokta bir mesaj. Sayılar metinle aynı
 * yerden üretiliyor: 100 mesajın 20'si randevu alır, randevu alanın
 * dörtte üçü gelir.
 */

const GELME = 0.75;

type Durum = { ad: string; not: string; mesaj: number; randevu: number };

const DURUMLAR: Durum[] = [
  {
    ad: "Bugün",
    not: "Mesajların çoğu cevap beklerken soğuyor.",
    mesaj: 100,
    randevu: 20,
  },
  {
    ad: "Reklamı iki katına çıkarırsanız",
    not: "Harcama iki katı. Kaybolan mesaj da iki katı.",
    mesaj: 200,
    randevu: 40,
  },
  {
    ad: "Önce cevap düzenini kurarsanız",
    not: "Reklam harcaması aynı. Cevapsız kalan mesaj azalıyor.",
    mesaj: 100,
    randevu: 40,
  },
];

const SUTUN = 20;
const ARA = 15;

function Noktalar({ d }: { d: Durum }) {
  const gelen = d.randevu * GELME;
  const satir = Math.ceil(d.mesaj / SUTUN);
  return (
    <svg
      viewBox={`0 0 ${SUTUN * ARA} ${10 * ARA}`}
      className="w-full"
      role="img"
      aria-label={`${d.mesaj} mesaj, ${d.randevu} randevu, ${gelen} gelen müşteri`}
    >
      {Array.from({ length: d.mesaj }, (_, i) => {
        const x = (i % SUTUN) * ARA + ARA / 2;
        const y = Math.floor(i / SUTUN) * ARA + ARA / 2 + (10 - satir) * ARA;
        // Gelenler en altta toplanır: göz iki kâğıdı aynı hizada kıyaslar.
        const sira = d.mesaj - 1 - i;
        if (sira < gelen)
          return <circle key={i} cx={x} cy={y} r="5.6" fill="#0a5c4d" />;
        if (sira < d.randevu)
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4.7"
              fill="#ffffff"
              stroke="#0a5c4d"
              strokeWidth="1.8"
            />
          );
        return <circle key={i} cx={x} cy={y} r="3.4" fill="#a9c0b8" />;
      })}
    </svg>
  );
}

export default function YolKarsilastirma() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {DURUMLAR.map((d) => (
          <figure
            key={d.ad}
            className="flex flex-col rounded-xl bg-kagit p-5 sm:p-6"
          >
            <Noktalar d={d} />
            <figcaption className="mt-5">
              <p className="text-[17px] font-bold leading-snug">{d.ad}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="baslik text-5xl tabular-nums text-cam">
                  {d.randevu * GELME}
                </span>
                <span className="text-[16px] font-medium">müşteri geliyor</span>
              </p>
              <p className="mt-3 text-[16px] leading-relaxed text-soluk">
                {d.not}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-soluk">
        <li className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#a9c0b8]" /> Kaybolan mesaj
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border-2 border-cam bg-kagit" />
          Randevu alıp gelmeyen
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-cam" /> Gelen müşteri
        </li>
        <li className="basis-full lg:ml-auto lg:basis-auto">
          Örnek hesaptır, gerçek bir işletmeye ait değildir.
        </li>
      </ul>
    </div>
  );
}
