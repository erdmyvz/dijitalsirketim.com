import { notFound } from "next/navigation";
import Form from "@/components/panel/Form";
import { ALAN, Kart, Satir, Ust } from "@/components/panel/parcalar";
import { veriOku } from "@/lib/doktor/depo";
import { gostergeBul, oneriler } from "@/lib/doktor/kurallar";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { isAc } from "../../eylemler";

export default async function IsSayfasi({
  params,
}: PageProps<"/panel/[firma]/is">) {
  await oturumZorunlu();
  const [{ firma: fid }, v] = await Promise.all([params, veriOku()]);
  const f = v.firmalar.find((x) => x.id === fid);
  if (!f) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Ust
        geri={{ href: `/panel/${fid}`, etiket: f.ad }}
        baslik="İş aç"
        alt="İş gerçekten başladığında aç. Taslak iş değildir."
      />
      <Kart>
        <Form eylem={isAc} dugme="İşi aç">
          <input type="hidden" name="firma" value={fid} />
          <Satir
            etiket="Çözüm"
            ipucu="Bu firmaya uygunluk sırasına göre dizili."
          >
            <select name="cozum" required className={ALAN}>
              {oneriler(v, fid).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.ad} · ölçü: {gostergeBul(v, c.gosterge).ad}
                </option>
              ))}
            </select>
          </Satir>
          <Satir
            etiket="Başlık (isteğe bağlı)"
            ipucu="İzinli firmada Referanslar sayfasına da bu başlık çıkar."
          >
            <input name="baslik" maxLength={160} className={ALAN} />
          </Satir>
          <Satir
            etiket="Ne bekliyorsun?"
            ipucu="Tek cümle: ne yaparsak hangi sayı ne kadar değişir."
          >
            <textarea
              name="hipotez"
              required
              rows={3}
              maxLength={500}
              className={ALAN}
            />
          </Satir>
          <Satir etiket="Kontrol tarihi">
            <input
              type="date"
              name="kontrol"
              min={v.bugun}
              required
              className={ALAN}
            />
          </Satir>
          <Satir
            etiket="Hedef değer (isteğe bağlı)"
            ipucu="Bugünkü değeri bilinmeyen ölçüde hedef şart."
          >
            <input
              name="hedef"
              inputMode="decimal"
              maxLength={40}
              className={ALAN}
            />
          </Satir>
          <Satir etiket="Maliyet, TL (isteğe bağlı)">
            <input
              name="maliyet"
              inputMode="decimal"
              maxLength={40}
              className={ALAN}
            />
          </Satir>
        </Form>
      </Kart>
    </div>
  );
}
