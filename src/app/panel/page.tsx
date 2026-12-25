import { isDeepStrictEqual } from "node:util";
import Link from "next/link";
import Basvurular from "@/components/panel/Basvurular";
import { GuvenCizgisi, SonCalisma, Taslaklar } from "@/components/panel/duzen";
import Form from "@/components/panel/Form";
import {
  ALAN,
  Kart,
  Ok,
  Satir,
  Ust,
  tarihYaz,
} from "@/components/panel/parcalar";
import { Halka, Harita, Yapilacaklar, durumBul } from "@/components/panel/yol";
import { basvurulariOku, veriOku, vitrinOku } from "@/lib/doktor/depo";
import { basamakBul, vitrin } from "@/lib/doktor/kurallar";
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

  const satirlar = v.firmalar.map((f) => ({
    f,
    d: durumBul(v, f),
    b: basamakBul(v, f),
  }));

  return (
    <>
      <Ust baslik="Firmalar" alt={tarihYaz(v.bugun)} />

      {/* Aranacak kişi varsa her şeyden önce o görünür. */}
      {basvurular.bekleyen.length > 0 && <Basvurular {...basvurular} />}

      <SonCalisma v={v} />
      <Taslaklar v={v} />
      <Harita v={v} satirlar={satirlar} />

      <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {satirlar.map(({ f, d, b }) => (
          <li
            key={f.id}
            className="flex flex-col rounded-3xl bg-kagit p-5 sm:p-7"
          >
            <div className="flex items-center gap-5">
              <Halka biten={d.biten} toplam={d.isler.length} />
              <div className="min-w-0">
                <h2 className="break-words text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                  <Link
                    href={`/panel/${f.id}`}
                    className="hover:underline hover:underline-offset-4"
                  >
                    {f.ad}
                  </Link>
                </h2>
                <p className="mt-0.5 text-soluk">
                  {d.evre.no}. evre: {d.evre.ad}
                </p>
              </div>
            </div>
            {!f.kendi && v.bilgi.guven && (
              <Link
                href={`/panel/${f.id}#bag`}
                className="mt-4 flex min-h-11 items-center rounded-2xl bg-gumus px-4 py-2 hover:underline hover:underline-offset-4"
              >
                {b ? (
                  <GuvenCizgisi b={b} adet={v.bilgi.guven.length} />
                ) : (
                  <span className="text-sm font-semibold text-gece-acik">
                    Güven basamağını seç
                  </span>
                )}
              </Link>
            )}
            <div className="mt-6 flex-1">
              <Yapilacaklar d={d} />
            </div>
            <Link
              href={`/panel/${f.id}#isler`}
              className="mt-6 flex min-h-11 items-center justify-between gap-4 border-t border-hat/60 pt-4 text-sm"
            >
              <span className="font-semibold">
                {d.acik.length ? `${d.acik.length} açık iş` : "Açık iş yok"}
              </span>
              {d.kalan !== null && (
                <span
                  className={
                    d.kalan <= 0
                      ? "rounded-full bg-gece px-3 py-1 font-semibold text-white"
                      : "text-soluk"
                  }
                >
                  {d.kalan <= 0
                    ? "Kontrol günü geldi"
                    : `İlk kontrole ${d.kalan} gün`}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        {basvurular.bekleyen.length === 0 && <Basvurular {...basvurular} />}

        <Kart baslik="Referanslar sayfası">
          <p className="mb-4 text-sm text-soluk">
            {guncel
              ? "Yayındaki sayfa kayıtlarla aynı."
              : `Kayıtlar yayındaki sayfadan farklı. Güncellersen ${
                  taslak.firmalar.map((f) => f.ad).join(", ") || "hiçbir firma"
                } görünür; rakam izni olmayanın sayısı çıkmaz.`}
          </p>
          <Form eylem={vitrinYayinla} dugme="Referansları güncelle" sade />
        </Kart>

        <details className="group rounded-3xl bg-kagit">
          <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 text-xl font-semibold tracking-[-0.02em] sm:px-7">
            Yeni firma ekle
            <Ok />
          </summary>
          <div className="px-5 pb-6 sm:px-7">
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
      </div>
    </>
  );
}
