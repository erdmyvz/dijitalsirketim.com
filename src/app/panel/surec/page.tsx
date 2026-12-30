import { Kart } from "@/components/panel/parcalar";
import Yolculuk from "@/components/panel/Yolculuk";
import { veriOku } from "@/lib/doktor/depo";
import { oturumZorunlu } from "@/lib/doktor/oturum";

/** Süreç: müşteriyi bulmaktan işe başlamaya, tek yolda dört durak. */
export default async function SurecSayfasi() {
  await oturumZorunlu();
  const { surec } = (await veriOku()).bilgi;
  if (!surec) {
    return (
      <Kart baslik="Süreç hazırlanıyor">
        <p className="text-soluk">
          Bilgi deposu panele gönderildiğinde burada açılır.
        </p>
      </Kart>
    );
  }
  return <Yolculuk surec={surec} />;
}
