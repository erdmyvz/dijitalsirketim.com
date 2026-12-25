import { notFound } from "next/navigation";
import Form from "@/components/panel/Form";
import { Ikon } from "@/components/panel/ikon";
import {
  ALAN,
  Kart,
  Satir,
  Secenekler,
  Ust,
  tarihYaz,
} from "@/components/panel/parcalar";
import { veriOku } from "@/lib/doktor/depo";
import { basamakBul, sorular } from "@/lib/doktor/kurallar";
import { oturumZorunlu } from "@/lib/doktor/oturum";
import { cevapYaz } from "../../eylemler";

const TEMEL: Record<string, string> = {
  harita_kaydi_dogru: "Harita kayıtlarında ad, adres ve saat doğru mu?",
  randevu_yolu_calisiyor: "Müşteri tek dokunuşla randevu isteyebiliyor mu?",
  kaynak_takibi: "Müşterinin nereden geldiği kaydediliyor mu?",
};
const VAR_YOK = [
  ["var", "Evet"],
  ["yok", "Hayır"],
] as const;
const NAKIT = [
  ["yok", "Rahat"],
  ["var", "Sıkışık"],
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

  // Basamak seçilmemişse hiçbir soru beklemez.
  const no = basamakBul(v, f)?.no ?? Infinity;
  // Para soruları görüşmenin sonuna kalır.
  const alanlar = v.bilgi.teshis.toSorted(
    (a, b) =>
      Math.min(...a.sorular.map((s) => s.basamak ?? 1)) -
      Math.min(...b.sorular.map((s) => s.basamak ?? 1)),
  );

  const soru = (
    alan: string,
    metin: string,
    secenekler: typeof VAR_YOK | typeof UCLU | typeof NAKIT,
    secili: string | undefined,
    kanit: { kanit?: string; tarih?: string } | undefined,
    ek: { basamak?: number; amac?: string } = {},
  ) => (
    <details
      key={alan}
      className="group border-t border-hat/60 first:border-t-0"
    >
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3">
        <span className="text-[15px] leading-snug">{metin}</span>
        <span
          className={`flex shrink-0 items-center gap-1.5 text-sm font-semibold ${secili ? "text-gece-acik" : "text-soluk"}`}
        >
          {!secili && no < (ek.basamak ?? 1) && (
            <Ikon ad="lock" className="size-4" />
          )}
          {secenekler.find(([d]) => d === secili)?.[1] ??
            (no < (ek.basamak ?? 1) ? `${ek.basamak}. basamakta` : "Sor")}
        </span>
      </summary>
      <div className="pb-5 pt-1">
        <Form eylem={cevapYaz} dugme="Cevabı yaz" sade>
          <input type="hidden" name="firma" value={fid} />
          <input type="hidden" name="alan" value={alan} />
          {ek.amac && (
            <p className="text-sm text-soluk">Öğrenmek istediğin: {ek.amac}</p>
          )}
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
    <div className="mx-auto max-w-2xl space-y-5">
      <Ust
        geri={{ href: `/panel/${fid}`, etiket: f.ad }}
        baslik="Teşhis"
        alt={`${Object.keys(f.teshis.cevaplar).length}/${sorular(v).length} soru cevaplı. Sohbet ederken sor; hiçbiri rakam istemez.`}
      />
      <Kart baslik="Temel kontroller">
        {Object.entries(TEMEL).map(([alan, metin]) =>
          soru(alan, metin, VAR_YOK, temelDegeri(alan), f.kanitlar?.[alan]),
        )}
      </Kart>
      {alanlar.map((b) => (
        <Kart key={b.id} baslik={b.ad}>
          {b.sorular.map((s) => {
            const c = f.teshis.cevaplar[s.id];
            return soru(
              s.id,
              s.yumusak ?? s.metin,
              UCLU,
              c && ["yok", "belirsiz", "var"][c.deger],
              c,
              { basamak: s.basamak, amac: s.yumusak && s.metin },
            );
          })}
        </Kart>
      ))}
      <Kart baslik="En son">
        {soru(
          "nakit_riski",
          "Önümüzdeki üç ay rahat mı, sıkışık mı? Rakam gerekmez.",
          NAKIT,
          temelDegeri("nakit_riski"),
          f.kanitlar?.nakit_riski,
          {
            basamak: v.bilgi.evreler
              .flatMap((e) => e.olcut)
              .find((o) => o.alan === "nakit_riski")?.basamak,
            amac: "gecikmiş ödeme ya da birkaç haftalık para var mı? Sıkışıksa masraf çıkaran iş önerilmez.",
          },
        )}
      </Kart>
    </div>
  );
}
