import { notFound } from "next/navigation";
import { Guven, Taslaklar } from "@/components/panel/duzen";
import Form from "@/components/panel/Form";
import {
  ALAN,
  Dugme,
  GUVEN_ADI,
  Kart,
  Ok,
  SONUC_ADI,
  Satir,
  Ust,
  sayiYaz,
  tarihYaz,
} from "@/components/panel/parcalar";
import {
  Halka,
  Yapilacaklar,
  Yol,
  durumBul,
  kalanYaz,
} from "@/components/panel/yol";
import { veriOku } from "@/lib/doktor/depo";
import {
  bayatlar,
  gostergeBul,
  gun,
  olcumlerOf,
  oneriler,
  sorular,
  teshisPuani,
} from "@/lib/doktor/kurallar";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { isKapat, izinYaz, profilYaz } from "../eylemler";

const YAZILDI: Record<string, string> = {
  olcum: "Ölçüm yazıldı.",
  is: "İş açıldı.",
  kapandi: "İş kapandı, sonuç hesaplandı.",
};

export default async function FirmaSayfasi({
  params,
  searchParams,
}: PageProps<"/panel/[firma]">) {
  await oturumZorunlu();
  const [{ firma: fid }, { yazildi }, v] = await Promise.all([
    params,
    searchParams,
    veriOku(),
  ]);
  const f = v.firmalar.find((x) => x.id === fid);
  if (!f) notFound();

  const d = durumBul(v, f);
  const puan = teshisPuani(v, f);
  const isler = v.isler[fid] ?? [];
  const kapali = isler.filter((i) => i.sonuc !== "acik").reverse();
  const olcumler = olcumlerOf(v, fid);
  const son = [...new Map(olcumler.map((o) => [o.gosterge, o])).values()];
  const eski = new Map(bayatlar(v, fid).map((b) => [b.id, b.gun]));
  const cevapli = Object.keys(f.teshis.cevaplar).length;
  const bildirim =
    typeof yazildi === "string" && Object.hasOwn(YAZILDI, yazildi)
      ? YAZILDI[yazildi]
      : null;

  return (
    <>
      <Ust
        geri={{ href: "/panel", etiket: "Firmalar" }}
        baslik={f.ad}
        alt={f.sektor_adi ?? f.sektor}
      />
      {bildirim && (
        <p role="status" className="text-sm font-medium text-gece-acik">
          {bildirim}
        </p>
      )}

      <Yol v={v} d={d} />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0 space-y-5">
          <Taslaklar v={v} fid={fid} />
          <Kart baslik="Bu evrede yapılacaklar">
            <Yapilacaklar d={d} />
          </Kart>
          <Guven v={v} f={f} />

          <Kart baslik="Açık işler" id="isler">
            {d.acik.length === 0 && (
              <p className="text-sm text-soluk">Açık iş yok.</p>
            )}
            <ul className="divide-y divide-hat/60">
              {d.acik.map((i) => {
                const g = gostergeBul(v, i.gosterge);
                const kalan = gun(i.kontrol) - gun(v.bugun);
                const sure = gun(i.kontrol) - gun(i.baslangic);
                const gecen = Math.min(1, Math.max(0, 1 - kalan / sure));
                return (
                  <li key={i.id} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-semibold leading-snug">{i.baslik}</p>
                      <p
                        className={`shrink-0 text-sm ${
                          kalan <= 0
                            ? "rounded-full bg-gece px-3 py-1 font-semibold text-white"
                            : "text-soluk"
                        }`}
                      >
                        {kalan <= 0 ? "Kontrol günü geldi" : kalanYaz(kalan)}
                      </p>
                    </div>
                    <div
                      className="mt-3 h-2 overflow-hidden rounded-full bg-black/[0.07]"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full rounded-full bg-gece-acik"
                        style={{ width: `max(0.5rem, ${gecen * 100}%)` }}
                      />
                    </div>
                    <div className="mt-1.5 flex justify-between gap-4 text-sm text-soluk">
                      <span>Başladı: {tarihYaz(i.baslangic)}</span>
                      <span className="text-right">
                        Kontrol: {tarihYaz(i.kontrol)}
                      </span>
                    </div>
                    <p className="mt-3 text-sm">
                      {g.ad}
                      {i.once && (
                        <>
                          , başlangıç <b>{sayiYaz(i.once.deger)}</b>
                        </>
                      )}
                      {i.hedef !== null && (
                        <>
                          , hedef <b>{sayiYaz(i.hedef)}</b>
                        </>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-soluk">{i.hipotez}</p>
                    {i.baska_degisen && (
                      <p className="mt-1 text-sm text-soluk">
                        Zayıf kanıt sayılacak: {i.baska_degisen}
                      </p>
                    )}
                    <details className="group mt-1">
                      <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-gece-acik">
                        İşi kapat
                        <Ok />
                      </summary>
                      <div className="pb-2 pt-2">
                        <Form eylem={isKapat} dugme="Sonucu hesapla ve kapat">
                          <input type="hidden" name="firma" value={fid} />
                          <input type="hidden" name="is" value={i.id} />
                          <Satir
                            etiket="Öğrendiğin (isteğe bağlı)"
                            ipucu="Tek cümle; sonraki firmaya da yarasın."
                          >
                            <input
                              name="ders"
                              maxLength={500}
                              className={ALAN}
                            />
                          </Satir>
                          <Satir
                            etiket="Aynı sürede başka ne değişti? (isteğe bağlı)"
                            ipucu="Doluysa sonuç zayıf kanıt sayılır."
                          >
                            <input
                              name="baska"
                              maxLength={500}
                              className={ALAN}
                            />
                          </Satir>
                        </Form>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5">
              <Dugme href={`/panel/${fid}/is`}>İş aç</Dugme>
            </div>
          </Kart>

          {kapali.length > 0 && (
            <Kart baslik="Kapanan işler">
              <ul className="space-y-3">
                {kapali.map((i) => (
                  <li key={i.id}>
                    <p className="font-semibold">{i.baslik}</p>
                    <p className="mt-0.5 text-sm text-soluk">
                      {tarihYaz(i.baslangic)} · {SONUC_ADI[i.sonuc]}
                      {i.kanit === "zayif" && " (zayıf kanıt)"}
                      {i.sonra &&
                        ` · ${gostergeBul(v, i.gosterge).ad}: ${sayiYaz(i.sonra.deger)}`}
                    </p>
                  </li>
                ))}
              </ul>
            </Kart>
          )}
        </div>

        <div className="min-w-0 space-y-5">
          <Kart baslik="Bilinen sayılar">
            {son.length === 0 && (
              <p className="text-sm text-soluk">Henüz ölçüm yok.</p>
            )}
            <ul className="divide-y divide-hat/60">
              {son.map((o) => {
                const g = gostergeBul(v, o.gosterge);
                return (
                  <li key={o.gosterge} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <p>{g.ad}</p>
                      <p className="shrink-0 font-semibold tabular-nums">
                        {sayiYaz(o.deger)}{" "}
                        <span className="text-sm font-normal text-soluk">
                          {g.birim}
                        </span>
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm text-soluk">
                      {tarihYaz(o.tarih)} · {GUVEN_ADI[o.guven]} · {o.kaynak}
                    </p>
                    {eski.has(o.gosterge) && (
                      <p className="mt-0.5 text-sm font-medium text-gece-acik">
                        {eski.get(o.gosterge)} gündür yenilenmedi
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-5">
              <Dugme href={`/panel/${fid}/olcum`}>Ölçüm yaz</Dugme>
            </div>
          </Kart>

          <Kart baslik="Teşhis">
            <div className="flex items-center gap-5">
              <Halka
                biten={puan ? puan.toplam : cevapli}
                toplam={puan ? sorular(v).length * 2 : sorular(v).length}
              />
              <p className="text-sm text-soluk">
                {puan
                  ? "Teşhis puanı. Yedi alanın toplamı."
                  : "Cevaplanan soru. Puan, hepsi bitince hesaplanır."}
              </p>
            </div>
            {puan && (
              <ul className="mt-5 space-y-3 text-sm">
                {v.bilgi.teshis.map((b) => (
                  <li key={b.id}>
                    <span className="flex justify-between gap-4">
                      <span>{b.ad}</span>
                      <span className="tabular-nums text-soluk">
                        {puan.fonksiyon[b.id]}/{b.sorular.length * 2}
                      </span>
                    </span>
                    <span
                      className="mt-1.5 block h-2 overflow-hidden rounded-full bg-black/[0.07]"
                      aria-hidden="true"
                    >
                      <span
                        className="block h-full rounded-full bg-gece-acik"
                        style={{
                          width: `${(puan.fonksiyon[b.id] / (b.sorular.length * 2)) * 100}%`,
                        }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-5">
              <Dugme href={`/panel/${fid}/teshis`}>
                {puan
                  ? "Teşhisi yenile"
                  : cevapli
                    ? "Teşhise devam et"
                    : "Teşhise başla"}
              </Dugme>
            </div>
          </Kart>

          <Kart baslik="Önerilen çözümler">
            <ol className="space-y-3">
              {oneriler(v, fid)
                .slice(0, 5)
                .map((c) => (
                  <li key={c.id}>
                    <p className="font-semibold">
                      {c.ad}{" "}
                      <span className="text-sm font-normal text-soluk">
                        {c.duzey}
                      </span>
                    </p>
                    <p className="mt-0.5 text-sm text-soluk">{c.adimlar[0]}</p>
                  </li>
                ))}
            </ol>
          </Kart>

          <Kart baslik="Dili ve kuralları">
            <p className="text-sm text-soluk">
              {f.hedef_kitle ?? "Kime hitap ettiği henüz yazılmadı."}
            </p>
            <details className="group mt-2">
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-gece-acik">
                Düzenle
                <Ok />
              </summary>
              <Form eylem={profilYaz} dugme="Kaydet" sade>
                <input type="hidden" name="firma" value={fid} />
                {(
                  [
                    ["hedef_kitle", "Müşterisi kim?", f.hedef_kitle ?? "", 2],
                    ["ses", "Nasıl konuşur?", f.ses ?? "", 3],
                    [
                      "yasakli_ifadeler",
                      "Hangi sözler kullanılmaz? Her satıra bir tane.",
                      (f.yasakli_ifadeler ?? []).join("\n"),
                      4,
                    ],
                    [
                      "ozel_kurallar",
                      "Uyulacak kurallar. Her satıra bir tane.",
                      f.ozel_kurallar.join("\n"),
                      7,
                    ],
                  ] as const
                ).map(([ad, etiket, deger, satir]) => (
                  <Satir key={ad} etiket={etiket}>
                    <textarea
                      name={ad}
                      defaultValue={deger}
                      rows={satir}
                      maxLength={satir > 3 ? 6000 : 500}
                      className={ALAN}
                    />
                  </Satir>
                ))}
              </Form>
            </details>
          </Kart>

          <Kart baslik="Yayın izni">
            <Form eylem={izinYaz} dugme="İzni kaydet" sade>
              <input type="hidden" name="firma" value={fid} />
              {(
                [
                  ["ad", "Adı sitede yazılabilir"],
                  ["calisma", "Yapılan iş anlatılabilir"],
                  ["rakamlar", "Sonuç rakamları yazılabilir"],
                ] as const
              ).map(([ad, etiket]) => (
                <label
                  key={ad}
                  className="flex min-h-11 cursor-pointer items-center gap-3"
                >
                  <input
                    type="checkbox"
                    name={ad}
                    defaultChecked={f.izin[ad]}
                    className="size-5 accent-gece-acik"
                  />
                  {etiket}
                </label>
              ))}
              <Satir etiket="İzni kim, nasıl verdi?">
                <input
                  name="not"
                  defaultValue={f.izin.not ?? ""}
                  maxLength={500}
                  className={ALAN}
                />
              </Satir>
            </Form>
          </Kart>
        </div>
      </div>
    </>
  );
}
