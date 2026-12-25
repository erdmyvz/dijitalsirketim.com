import Link from "next/link";
import { guvenYaz, kararYaz } from "@/app/panel/eylemler";
import type { PanelVeri } from "@/lib/doktor/depo";
import {
  basamakBul,
  gun,
  type Basamak,
  type Firma,
} from "@/lib/doktor/kurallar";
import type { Taslak } from "@/lib/doktor/ogren";
import { Konusma } from "./anlatim";
import Form from "./Form";
import { Ikon } from "./ikon";
import Kopyala from "./Kopyala";
import { ALAN, Kart, Ok, Satir, tarihYaz } from "./parcalar";

/** Arka planda çalışan düzenin son hâli ve onay bekleyen taslaklar. */

const AJAN: Record<string, string> = {
  "sirket-doktoru": "Şirket doktoru",
  "reklam-yoneticisi": "Reklam yöneticisi",
  "metin-yazari": "Metin yazarı",
  "icerik-yoneticisi": "İçerik yöneticisi",
  "musteri-temsilcisi": "Müşteri temsilcisi",
};

function TaslakSatiri({ t, firma }: { t: Taslak; firma?: string }) {
  return (
    <li className="border-t border-hat/60 first:border-0">
      <details className="group">
        <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 py-3">
          <span className="min-w-0">
            <span className="block font-semibold leading-snug">{t.baslik}</span>
            <span className="text-sm text-soluk">
              {[firma, AJAN[t.ajan], tarihYaz(t.tarih)]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </span>
          <Ok />
        </summary>
        <div className="space-y-4 pb-5">
          <p className="rounded-2xl bg-gumus p-5 break-words whitespace-pre-line">
            {t.metin}
          </p>
          <p className="text-sm text-soluk">{t.neden}</p>
          {t.eksik && (
            <p className="text-sm">
              <b>Eksik:</b> {t.eksik}
            </p>
          )}
          <Kopyala metin={t.metin} />
          <div className="grid gap-4 border-t border-hat/60 pt-4">
            <Form eylem={kararYaz} dugme="Kullanacağım">
              <input type="hidden" name="tur" value="taslak" />
              <input type="hidden" name="id" value={t.id} />
              <input type="hidden" name="karar" value="onay" />
            </Form>
            <Form eylem={kararYaz} dugme="Olmadı" sade>
              <input type="hidden" name="tur" value="taslak" />
              <input type="hidden" name="id" value={t.id} />
              <input type="hidden" name="karar" value="ret" />
              <Satir etiket="Neden? Bir sonraki taslak buna göre yazılır.">
                <input name="not" required maxLength={300} className={ALAN} />
              </Satir>
            </Form>
          </div>
        </div>
      </details>
    </li>
  );
}

export const bekleyenTaslaklar = (v: PanelVeri, fid?: string) =>
  (v.bilgi.taslaklar ?? []).filter(
    (t) => !v.bilgi.kararlar?.[`taslak:${t.id}`] && (!fid || t.firma === fid),
  );

export function Taslaklar({ v, fid }: { v: PanelVeri; fid?: string }) {
  const l = bekleyenTaslaklar(v, fid);
  if (!l.length) return null;
  return (
    <Kart baslik={`Onayını bekleyen (${l.length})`}>
      <ul>
        {l.map((t) => (
          <TaslakSatiri
            key={t.id}
            t={t}
            firma={
              fid ? undefined : v.firmalar.find((f) => f.id === t.firma)?.ad
            }
          />
        ))}
      </ul>
    </Kart>
  );
}

/** Tek satırlık sağlık durumu: çalıştı mı, ne yaptı? */
export function SonCalisma({ v }: { v: PanelVeri }) {
  const son = v.bilgi.gunluk?.at(-1);
  const gecen = son ? gun(v.bugun) - gun(son.tarih) : null;
  const durdu = gecen !== null && gecen >= 2;
  return (
    <details className="group rounded-3xl bg-kagit">
      <summary className="flex min-h-16 cursor-pointer items-center gap-4 px-5 py-4 sm:px-7">
        <span
          className={`grid size-10 flex-none place-items-center rounded-full ${
            son && !durdu && !son.sorun
              ? "bg-gece text-white"
              : "border-2 border-gece text-gece"
          }`}
        >
          <Ikon
            ad={son && !durdu && !son.sorun ? "check" : "hourglass"}
            className="size-5"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug">
            {!son
              ? "Arka plandaki düzen henüz çalışmadı"
              : durdu
                ? `${gecen} gündür çalışmadı`
                : son.ozet}
          </span>
          <span className="text-sm text-soluk">
            {!son
              ? "İlk çalışmadan sonra özeti burada görünür."
              : durdu
                ? "Bilgisayar, Claude ve disk açık mı?"
                : `${gecen === 0 ? "Bugün" : "Dün"} ${son.saat}`}
          </span>
        </span>
        {son && <Ok />}
      </summary>
      {son && (
        <div className="space-y-3 px-5 pb-6 text-sm sm:px-7">
          {son.sorun && <p className="font-medium">{son.sorun}</p>}
          <ul className="space-y-2">
            {son.yapilan.map((y) => (
              <li key={y} className="flex gap-3">
                <Ikon ad="check" className="size-5 text-gece-acik" />
                <span className="min-w-0">{y}</span>
              </li>
            ))}
          </ul>
          <p className="text-soluk">
            Son çalışma: {tarihYaz(son.tarih)} {son.saat}
          </p>
        </div>
      )}
    </details>
  );
}

/** Yedi basamağın küçük hâli; firma kartında yer tutar. */
export function GuvenCizgisi({ b, adet }: { b: Basamak; adet: number }) {
  return (
    <span className="flex items-center gap-3 text-sm">
      <span className="flex h-6 items-end gap-0.5" aria-hidden="true">
        {Array.from({ length: adet }, (_, i) => (
          <span
            key={i}
            className={`w-1.5 rounded-sm ${i < b.no ? "bg-gece-acik" : "bg-black/10"}`}
            style={{ height: `${25 + (i * 75) / (adet - 1)}%` }}
          />
        ))}
      </span>
      <span>
        Güven {b.no}/{adet}: <b className="font-semibold">{b.ad}</b>
      </span>
    </span>
  );
}

/** Firmayla bağ: bugün ne söylenir, ne sorulmaz, ne zaman ilerlenir. */
export function Guven({ v, f }: { v: PanelVeri; f: Firma }) {
  const hepsi = v.bilgi.guven ?? [];
  if (f.kendi || !hepsi.length) return null;
  const b = basamakBul(v, f);
  const sonraki = b && hepsi.find((x) => x.no === b.no + 1);

  const sec = (
    <ul className="space-y-1">
      {hepsi.map((x) => (
        <li key={x.id} className="flex items-center gap-4">
          <span
            className={`grid size-10 flex-none place-items-center rounded-full ${
              x.no === b?.no ? "bg-gece text-white" : "bg-gumus"
            }`}
          >
            <Ikon ad={x.ikon} className="size-5" />
          </span>
          <span className="min-w-0 flex-1 py-2">
            <span className="block font-semibold leading-snug">
              {x.no}. {x.ad}
            </span>
            <span className="text-sm text-soluk">{x.amac}</span>
          </span>
          {x.no !== b?.no && (
            <Form eylem={guvenYaz} dugme="Buradayız" sade>
              <input type="hidden" name="firma" value={f.id} />
              <input type="hidden" name="basamak" value={x.no} />
            </Form>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <Kart
      id="bag"
      baslik={
        b ? `Bağ: ${b.no}. basamak, ${b.ad}` : "Bu müşteriyle neredesiniz?"
      }
    >
      {b ? (
        <>
          <p className="mb-6 text-lg">{b.amac}</p>
          <Konusma b={b} />
          {sonraki && (
            <div className="mt-5">
              <Form eylem={guvenYaz} dugme={`Gördüm, sonraki: ${sonraki.ad}`}>
                <input type="hidden" name="firma" value={f.id} />
                <input type="hidden" name="basamak" value={sonraki.no} />
              </Form>
            </div>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 border-t border-hat/60 pt-2">
            <details className="group w-full">
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-gece-acik">
                Basamağı değiştir
                <Ok />
              </summary>
              <div className="pt-2">{sec}</div>
            </details>
            <Link
              href={`/panel/ogren/bag-kur/${b.id}`}
              className="inline-flex min-h-11 items-center text-sm text-soluk underline-offset-4 hover:underline"
            >
              Bu basamağı öğren
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="mb-4 text-sm text-soluk">
            Seçtiğin basamağa göre sistem hangi soruyu bekleteceğini bilir.
          </p>
          {sec}
        </>
      )}
    </Kart>
  );
}
