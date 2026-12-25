import { notFound } from "next/navigation";
import Form from "@/components/panel/Form";
import {
  ALAN,
  Kart,
  Satir,
  Secenekler,
  Ust,
  tarihYaz,
} from "@/components/panel/parcalar";
import { veriOku } from "@/lib/doktor/depo";
import { sorular } from "@/lib/doktor/kurallar";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { cevapYaz } from "../../eylemler";

const TEMEL: Record<string, string> = {
  nakit_riski: "Nakit riski var mı? (gecikmiş ödeme, birkaç haftalık para)",
  harita_kaydi_dogru: "Harita kayıtlarında ad, adres ve saat doğru mu?",
  randevu_yolu_calisiyor: "Müşteri tek dokunuşla randevu isteyebiliyor mu?",
  kaynak_takibi: "Müşterinin nereden geldiği kaydediliyor mu?",
};
const VAR_YOK = [
  ["var", "Evet"],
  ["yok", "Hayır"],
] as const;
const UCLU = [
  ["var", "Var"],
  ["belirsiz", "Belirsiz"],
  ["yok", "Yok"],
] as const;

/** Her soru ayrı kaydedilir: görüşme yarıda kalsa da yazılan durur. */
export default async function TeshisSayfasi({
  params,
}: PageProps<"/panel/[firma]/teshis">) {
  await oturumZorunlu();
  const [{ firma: fid }, v] = await Promise.all([params, veriOku()]);
  const f = v.firmalar.find((x) => x.id === fid);
  if (!f) notFound();

  const soru = (
    alan: string,
    metin: string,
    secenekler: typeof VAR_YOK | typeof UCLU,
    secili: string | undefined,
    kanit: { kanit?: string; tarih?: string } | undefined,
  ) => (
    <details key={alan} className="group border-t border-cizgi first:border-t-0">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3">
        <span className="text-[15px] leading-snug">{metin}</span>
        <span
          className={`shrink-0 text-sm font-semibold ${secili ? "text-emerald-400" : "text-zinc-400"}`}
        >
          {secenekler.find(([d]) => d === secili)?.[1] ?? "Sor"}
        </span>
      </summary>
      <div className="pb-5 pt-1">
        <Form eylem={cevapYaz} dugme="Cevabı yaz" sade>
          <input type="hidden" name="firma" value={fid} />
          <input type="hidden" name="alan" value={alan} />
          <Secenekler ad="deger" secenekler={secenekler} secili={secili} />
          <Satir
            etiket="Kanıt"
            ipucu={
              kanit?.tarih
                ? `Son kayıt: ${tarihYaz(kanit.tarih)}`
                : "Gördüğün belge, ekran ya da sahibinin sözü."
            }
          >
            <input
              name="kanit"
              required
              maxLength={500}
              defaultValue={kanit?.kanit}
              className={ALAN}
            />
          </Satir>
        </Form>
      </div>
    </details>
  );

  const temelDegeri = (alan: string) => {
    if (alan === "nakit_riski") return f.nakit_riski ?? undefined;
    const d = f.temel[alan];
    return d === null || d === undefined ? undefined : d ? "var" : "yok";
  };

  return (
    <>
      <Ust
        geri={{ href: `/panel/${fid}`, etiket: f.ad }}
        baslik="Teşhis"
        alt={`${Object.keys(f.teshis.cevaplar).length}/${sorular(v).length} soru cevaplı. Puan, hepsi cevaplanınca hesaplanır.`}
      />
      <Kart baslik="Temel kontroller">
        {Object.entries(TEMEL).map(([alan, metin]) =>
          soru(
            alan,
            metin,
            VAR_YOK,
            temelDegeri(alan),
            f.kanitlar?.[alan],
          ),
        )}
      </Kart>
      {v.bilgi.teshis.map((b) => (
        <Kart key={b.id} baslik={b.ad}>
          {b.sorular.map((s) => {
            const c = f.teshis.cevaplar[s.id];
            return soru(
              s.id,
              s.metin,
              UCLU,
              c && ["yok", "belirsiz", "var"][c.deger],
              c,
            );
          })}
        </Kart>
      ))}
    </>
  );
}
