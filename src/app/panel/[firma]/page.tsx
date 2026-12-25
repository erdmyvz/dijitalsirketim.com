import { notFound } from "next/navigation";
import Form from "@/components/panel/Form";
import {
  ALAN,
  Dugme,
  GUVEN_ADI,
  Kart,
  SONUC_ADI,
  Satir,
  Ust,
  sayiYaz,
  tarihYaz,
} from "@/components/panel/parcalar";
import { veriOku } from "@/lib/doktor/depo";
import {
  bayatlar,
  evreBul,
  gostergeBul,
  olcumlerOf,
  oneriler,
  siradaki,
  sorular,
  teshisPuani,
} from "@/lib/doktor/kurallar";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { isKapat, izinYaz } from "../eylemler";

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

  const e = evreBul(v, fid);
  const adim = siradaki(v, fid);
  const puan = teshisPuani(v, f);
  const isler = v.isler[fid] ?? [];
  const acik = isler.filter((i) => i.sonuc === "acik");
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
        alt={`${e.no}. evre: ${e.ad}. ${e.anlam}`}
      />
      {bildirim && (
        <p role="status" className="text-sm font-medium text-emerald-400">
          {bildirim}
        </p>
      )}

      <Kart baslik="Sıradaki adım" vurgulu>
        <p className="text-lg font-semibold leading-snug">{adim.metin}</p>
        {e.eksik.length > 1 && (
          <>
            <p className="mt-4 text-sm text-zinc-400">
              Bu evreyi bitirmek için ayrıca:
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-zinc-300">
              {e.eksik
                .filter((x) => x !== adim.metin)
                .map((x) => (
                  <li key={x}>{x}</li>
                ))}
            </ul>
          </>
        )}
      </Kart>

      <nav aria-label="Kayıt" className="flex flex-wrap gap-2">
        <Dugme href={`/panel/${fid}/olcum`}>Ölçüm yaz</Dugme>
        <Dugme href={`/panel/${fid}/is`}>İş aç</Dugme>
        <Dugme href={`/panel/${fid}/teshis`}>
          {`Teşhis ${cevapli}/${sorular(v).length}`}
        </Dugme>
      </nav>

      <Kart baslik="Açık işler">
        {acik.length === 0 && (
          <p className="text-sm text-zinc-400">Açık iş yok.</p>
        )}
        <ul className="divide-y divide-cizgi">
          {acik.map((i) => {
            const g = gostergeBul(v, i.gosterge);
            const gecti = i.kontrol <= v.bugun;
            return (
              <li key={i.id} className="py-4 first:pt-0 last:pb-0">
                <p className="font-semibold">{i.baslik}</p>
                <p
                  className={`mt-0.5 text-sm ${gecti ? "text-altin" : "text-zinc-400"}`}
                >
                  {gecti ? "Kontrol günü geldi" : "Kontrol"}:{" "}
                  {tarihYaz(i.kontrol)} · ölçü: {g.ad}
                  {i.once && ` · başlangıç ${sayiYaz(i.once.deger)}`}
                  {i.hedef !== null && ` · hedef ${sayiYaz(i.hedef)}`}
                </p>
                <p className="mt-1.5 text-sm text-zinc-400">{i.hipotez}</p>
                {i.baska_degisen && (
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Zayıf kanıt sayılacak: {i.baska_degisen}
                  </p>
                )}
                <details className="mt-2">
                  <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-indigo-400">
                    İşi kapat
                  </summary>
                  <div className="pb-2 pt-2">
                    <Form eylem={isKapat} dugme="Sonucu hesapla ve kapat">
                      <input type="hidden" name="firma" value={fid} />
                      <input type="hidden" name="is" value={i.id} />
                      <Satir
                        etiket="Öğrendiğin (isteğe bağlı)"
                        ipucu="Tek cümle; sonraki firmaya da yarasın."
                      >
                        <input name="ders" maxLength={500} className={ALAN} />
                      </Satir>
                      <Satir
                        etiket="Aynı sürede başka ne değişti? (isteğe bağlı)"
                        ipucu="Doluysa sonuç zayıf kanıt sayılır."
                      >
                        <input name="baska" maxLength={500} className={ALAN} />
                      </Satir>
                    </Form>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      </Kart>

      <Kart baslik="Bilinen sayılar">
        {son.length === 0 && (
          <p className="text-sm text-zinc-400">Henüz ölçüm yok.</p>
        )}
        <ul className="divide-y divide-cizgi">
          {son.map((o) => {
            const g = gostergeBul(v, o.gosterge);
            return (
              <li key={o.gosterge} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-zinc-300">{g.ad}</p>
                  <p className="shrink-0 font-semibold tabular-nums">
                    {sayiYaz(o.deger)}{" "}
                    <span className="text-sm font-normal text-zinc-400">
                      {g.birim}
                    </span>
                  </p>
                </div>
                <p className="mt-0.5 text-sm text-zinc-400">
                  {tarihYaz(o.tarih)} · {GUVEN_ADI[o.guven]} · {o.kaynak}
                </p>
                {eski.has(o.gosterge) && (
                  <p className="mt-0.5 text-sm text-altin">
                    {eski.get(o.gosterge)} gündür yenilenmedi
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </Kart>

      {puan && (
        <Kart baslik={`Teşhis puanı: ${puan.toplam}/42`}>
          <ul className="space-y-1.5 text-sm">
            {v.bilgi.teshis.map((b) => (
              <li key={b.id} className="flex justify-between gap-4">
                <span className="text-zinc-300">{b.ad}</span>
                <span className="tabular-nums">{puan.fonksiyon[b.id]}/6</span>
              </li>
            ))}
          </ul>
        </Kart>
      )}

      <Kart baslik="Önerilen çözümler">
        <ol className="space-y-3">
          {oneriler(v, fid)
            .slice(0, 5)
            .map((c) => (
              <li key={c.id}>
                <p className="font-semibold">
                  {c.ad}{" "}
                  <span className="text-sm font-normal text-zinc-400">
                    {c.duzey}
                  </span>
                </p>
                <p className="mt-0.5 text-sm text-zinc-400">{c.adimlar[0]}</p>
              </li>
            ))}
        </ol>
      </Kart>

      {kapali.length > 0 && (
        <Kart baslik="Kapanan işler">
          <ul className="space-y-3">
            {kapali.map((i) => (
              <li key={i.id}>
                <p className="font-semibold">{i.baslik}</p>
                <p className="mt-0.5 text-sm text-zinc-400">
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
                className="size-5 accent-indigo-500"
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
    </>
  );
}
