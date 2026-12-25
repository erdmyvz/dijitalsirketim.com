import { isDeepStrictEqual } from "node:util";
import Link from "next/link";
import Basvurular from "@/components/panel/Basvurular";
import Form from "@/components/panel/Form";
import {
  ALAN,
  Kart,
  Satir,
  Ust,
  tarihYaz,
} from "@/components/panel/parcalar";
import { basvurulariOku, veriOku, vitrinOku } from "@/lib/doktor/depo";
import { evreBul, siradaki, vitrin } from "@/lib/doktor/kurallar";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { firmaAc, vitrinYayinla } from "./eylemler";

/** Aranacak başvurular, firmalar ve her birinin bugün atılacak tek adımı. */
export default async function PanelSayfasi() {
  await oturumZorunlu();
  const [v, yayinda, basvurular] = await Promise.all([
    veriOku(),
    vitrinOku(),
    basvurulariOku(),
  ]);

  // Tarih her gün değişir; içerik değişmediyse sayfa güncel sayılır.
  // Metin karşılaştırması yetmez: jsonb alan sırasını korumaz.
  const taslak = vitrin(v);
  const guncel = isDeepStrictEqual(taslak, {
    ...yayinda,
    guncelleme: taslak.guncelleme,
  });

  return (
    <>
      <Ust baslik="Firmalar" alt={tarihYaz(v.bugun)} />

      <Basvurular {...basvurular} />

      <ul className="space-y-3">
        {v.firmalar.map((f) => {
          const e = evreBul(v, f.id);
          const adim = siradaki(v, f.id);
          const acik = (v.isler[f.id] ?? []).filter(
            (i) => i.sonuc === "acik",
          ).length;
          return (
            <li key={f.id}>
              <Link
                href={`/panel/${f.id}`}
                className={`block rounded-2xl border bg-yuzey p-5 transition-colors hover:border-zinc-500 ${
                  adim.tur === "kapat" ? "border-altin/50" : "border-cizgi"
                }`}
              >
                <p className="text-lg font-semibold tracking-[-0.01em]">
                  {f.ad}
                </p>
                <p className="mt-0.5 text-sm text-zinc-400">
                  {e.no}. evre: {e.ad} · {acik} açık iş
                </p>
                <p className="mt-3 text-sm font-medium text-altin">
                  Sıradaki adım
                </p>
                <p className="mt-0.5">{adim.metin}</p>
              </Link>
            </li>
          );
        })}
      </ul>

      <Kart baslik="Referanslar sayfası">
        <p className="mb-4 text-sm text-zinc-400">
          {guncel
            ? "Yayındaki sayfa kayıtlarla aynı."
            : `Kayıtlar yayındaki sayfadan farklı. Güncellersen ${
                taslak.firmalar.map((f) => f.ad).join(", ") || "hiçbir firma"
              } görünür; rakam izni olmayanın sayısı çıkmaz.`}
        </p>
        <Form eylem={vitrinYayinla} dugme="Referansları güncelle" sade />
      </Kart>

      <details className="rounded-2xl border border-cizgi bg-yuzey">
        <summary className="flex min-h-14 cursor-pointer items-center px-5 font-semibold text-zinc-300 sm:px-6">
          Yeni firma ekle
        </summary>
        <div className="px-5 pb-6 sm:px-6">
          <Form eylem={firmaAc} dugme="Firmayı ekle">
            <Satir etiket="İşletmenin adı">
              <input name="ad" required maxLength={120} className={ALAN} />
            </Satir>
            <Satir
              etiket="Kısa ad"
              ipucu="Küçük harf, rakam ve tire. Sonradan değişmez."
            >
              <input
                name="id"
                required
                maxLength={60}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                placeholder="ayse-kuafor"
                autoCapitalize="none"
                className={ALAN}
              />
            </Satir>
            <Satir etiket="Sektör">
              <input
                name="sektor"
                required
                maxLength={60}
                placeholder="kuafor"
                className={ALAN}
              />
            </Satir>
          </Form>
        </div>
      </details>
    </>
  );
}
