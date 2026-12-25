import Form from "@/components/panel/Form";
import { Kart, Ust, tarihYaz } from "@/components/panel/parcalar";
import { baglantiOku } from "@/lib/doktor/depo";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { bilgisayarBagla } from "../eylemler";

/** Arka planda çalışan bilgisayarı panele tanıtır. */
export default async function BaglaSayfasi({
  searchParams,
}: PageProps<"/panel/bagla">) {
  await oturumZorunlu();
  const [{ kod }, bagli] = await Promise.all([searchParams, baglantiOku()]);
  const gecerli = typeof kod === "string" && /^[0-9a-f]{64}$/.test(kod);
  const ayni = gecerli && bagli?.ozet === kod;

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Ust
        geri={{ href: "/panel", etiket: "Panel" }}
        baslik="Bilgisayarı bağla"
      />
      <Kart>
        {ayni ? (
          <p>Bu bilgisayar bağlı. Bağlandığı gün: {tarihYaz(bagli.tarih)}.</p>
        ) : gecerli ? (
          <div className="space-y-5">
            <p>Claude&apos;un sana söylediği kod bu mu?</p>
            <p className="text-5xl font-semibold tracking-[0.08em] tabular-nums">
              {kod.slice(0, 6).toUpperCase()}
            </p>
            <p className="text-sm text-soluk">
              Aynıysa bağla. Bu bilgisayar firma kayıtlarını okur, bilgi
              deposunu ve taslakları yazar. Başvuruları göremez.
              {bagli && " Önceki bilgisayarın bağlantısı kesilir."}
            </p>
            <Form eylem={bilgisayarBagla} dugme="Kod aynı, bağla">
              <input type="hidden" name="kod" value={kod} />
            </Form>
          </div>
        ) : (
          <p className="text-soluk">
            {bagli
              ? `Bir bilgisayar bağlı (${tarihYaz(bagli.tarih)}). Değiştirmek için Claude'dan yeni bağlantı iste.`
              : "Claude'dan bağlantı adresini iste."}
          </p>
        )}
      </Kart>
    </div>
  );
}
