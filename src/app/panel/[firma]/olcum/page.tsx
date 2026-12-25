import { notFound } from "next/navigation";
import Form from "@/components/panel/Form";
import {
  ALAN,
  Kart,
  Satir,
  Secenekler,
  Ust,
} from "@/components/panel/parcalar";
import { veriOku } from "@/lib/doktor/depo";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { olcumYaz } from "../../eylemler";

export default async function OlcumSayfasi({
  params,
}: PageProps<"/panel/[firma]/olcum">) {
  await oturumZorunlu();
  const [{ firma: fid }, v] = await Promise.all([params, veriOku()]);
  const f = v.firmalar.find((x) => x.id === fid);
  if (!f) notFound();

  // Açık işlerin beklediği göstergeler en üstte.
  const acik = new Set(
    (v.isler[fid] ?? [])
      .filter((i) => i.sonuc === "acik")
      .map((i) => i.gosterge),
  );
  const gostergeler = [...v.bilgi.gostergeler].sort(
    (a, b) => Number(acik.has(b.id)) - Number(acik.has(a.id)),
  );

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Ust
        geri={{ href: `/panel/${fid}`, etiket: f.ad }}
        baslik="Ölçüm yaz"
        alt="Müşterinin adını ve telefonunu yazma; yalnız sayı ve kaynağı."
      />
      <Kart>
        <Form eylem={olcumYaz} dugme="Ölçümü yaz">
          <input type="hidden" name="firma" value={fid} />
          <Satir etiket="Ne ölçtün?">
            <select name="gosterge" required className={ALAN}>
              {gostergeler.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.ad} ({g.birim}){acik.has(g.id) ? " · açık iş" : ""}
                </option>
              ))}
            </select>
          </Satir>
          <Satir etiket="Değer">
            <input
              name="deger"
              inputMode="decimal"
              required
              maxLength={40}
              className={ALAN}
            />
          </Satir>
          <fieldset>
            <legend className="mb-1.5 text-sm font-medium">
              Nereden biliyorsun?
            </legend>
            <Secenekler
              ad="guven"
              secenekler={[
                ["olcum", "Saydım"],
                ["beyan", "Söylediler"],
                ["tahmin", "Tahmin"],
              ]}
            />
          </fieldset>
          <Satir
            etiket="Kaynak"
            ipucu="Hangi ekran, rapor, defter ya da kimin sözü."
          >
            <input name="kaynak" required maxLength={500} className={ALAN} />
          </Satir>
          <Satir etiket="Tarih">
            <input
              type="date"
              name="tarih"
              defaultValue={v.bugun}
              max={v.bugun}
              required
              className={ALAN}
            />
          </Satir>
          <Satir etiket="Not (isteğe bağlı)">
            <input name="not" maxLength={500} className={ALAN} />
          </Satir>
        </Form>
      </Kart>
    </div>
  );
}
