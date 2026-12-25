import Link from "next/link";
import type { ReactNode } from "react";
import type { PanelVeri } from "@/lib/doktor/depo";
import {
  basamakBul,
  cozumDuzeyi,
  evreBul,
  olcumlerOf,
  type Basamak,
  type Gosterge,
} from "@/lib/doktor/kurallar";
import { adres, type Dugum } from "@/lib/doktor/ogren";
import { Ikon } from "./ikon";
import { Kart, sayiYaz, tarihYaz } from "./parcalar";

/** Haritanın ucundaki konunun görsel anlatımı; türüne göre biçimi değişir. */

const Bag = ({
  href,
  children,
}: {
  href: string | null;
  children: ReactNode;
}) =>
  href ? (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 font-semibold text-gece-acik underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  ) : (
    <span className="font-semibold">{children}</span>
  );

/** Konuşma balonları: karşı tarafın aklındaki, söylenecek, söylenmeyecek. */
export function Konusma({ b }: { b: Basamak }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-soluk">Aklından geçen</p>
      <p className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-gumus px-5 py-3 text-lg">
        {b.his}
      </p>
      <p className="pt-3 text-right text-sm text-soluk">Sen söyle</p>
      {b.soyle.map((s) => (
        <p
          key={s}
          className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md bg-gece px-5 py-3 text-lg text-white"
        >
          {s}
        </p>
      ))}
      <p className="pt-3 text-right text-sm text-soluk">Bunu henüz sorma</p>
      {b.sorma.map((s) => (
        <p
          key={s}
          className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md border border-dashed border-soluk/60 px-5 py-3 text-soluk line-through decoration-soluk/60"
        >
          {s}
        </p>
      ))}
      <div className="mt-6! flex items-start gap-4 rounded-2xl bg-gumus p-4">
        <Ikon ad="flag" className="mt-0.5 size-6 text-gece-acik" />
        <p>
          <span className="block text-sm text-soluk">
            Sonraki basamağın işareti
          </span>
          <span className="font-semibold">{b.gecis}</span>
        </p>
      </div>
    </div>
  );
}

function Formul({ g }: { g: Gosterge }) {
  const [hesap, ...ek] = g.formul.split(";");
  const kutu = "rounded-2xl px-5 py-4 text-center text-lg font-semibold";
  if (hesap.includes("÷")) {
    const [pay, payda] = hesap.split("÷").map((x) => x.trim());
    const yuzde = payda.endsWith("× 100");
    return (
      <div className="flex items-center justify-center gap-5">
        <div className="min-w-0 max-w-md flex-1 space-y-2">
          <p className={`${kutu} bg-gece text-white`}>{pay}</p>
          <p className="h-1 rounded-full bg-murekkep" aria-label="bölü" />
          <p className={`${kutu} bg-gumus`}>
            {payda.replace("× 100", "").trim()}
          </p>
        </div>
        {yuzde && <p className="text-4xl font-semibold text-soluk">%</p>}
      </div>
    );
  }
  const isaret = hesap.includes("−") ? "−" : hesap.includes(" + ") ? "+" : null;
  if (!isaret) return <p className={`${kutu} bg-gumus`}>{g.formul}</p>;
  return (
    <div className="space-y-2">
      {hesap.split(isaret).map((p, i) => (
        <div key={p} className="flex items-center gap-3">
          <span className="w-6 flex-none text-center text-2xl font-semibold text-soluk">
            {i > 0 && isaret}
          </span>
          <p
            className={`${kutu} flex-1 ${i === 0 ? "bg-gece text-white" : "bg-gumus"}`}
          >
            {p.trim()}
          </p>
        </div>
      ))}
      {ek.length > 0 && (
        <p className="pl-9 text-sm text-soluk">{ek.join(";").trim()}</p>
      )}
    </div>
  );
}

const YON = {
  artmali: ["arrow-up", "Artması iyi"],
  azalmali: ["arrow-down", "Azalması iyi"],
  bilgi: ["compass", "Tek başına iyi ya da kötü değil"],
} as const;

export function Anlatim({
  v,
  kok,
  konu,
}: {
  v: PanelVeri;
  kok: Dugum;
  konu: string;
}) {
  const [tur, id] = konu.split(":");
  const { bilgi } = v;

  if (tur === "guven") {
    const b = bilgi.guven?.find((x) => x.id === id);
    if (!b) return null;
    const burada = v.firmalar.filter((f) => basamakBul(v, f)?.no === b.no);
    return (
      <Kart>
        <Konusma b={b} />
        {burada.length > 0 && (
          <p className="mt-5 text-sm text-soluk">
            Şu an burada: {burada.map((f) => f.ad).join(", ")}
          </p>
        )}
      </Kart>
    );
  }

  if (tur === "alan") {
    const t = bilgi.teshis.find((x) => x.id === id);
    if (!t) return null;
    const katman = bilgi.ogren?.anla.find((g) => g.id === "uc-soru")?.konular;
    return (
      <Kart>
        <ol className="space-y-6">
          {t.sorular.map((s) => {
            const k = katman?.find((x) => x.id === s.katman);
            return (
              <li key={s.id} className="flex gap-4">
                <span className="grid size-12 flex-none place-items-center rounded-full bg-gece text-white">
                  <Ikon
                    ad={bilgi.ogren?.konular[`katman:${s.katman}`]?.ikon ?? ""}
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{k?.ad ?? s.katman}</p>
                  <p className="mt-1.5 w-fit rounded-3xl rounded-tl-md bg-gumus px-5 py-3">
                    {s.yumusak ?? s.metin}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 border-t border-hat/60 pt-3">
          <Bag
            href={
              bilgi.cozumler.some((c) => c.fonksiyon === id)
                ? `/panel/ogren/coz/${id}`
                : null
            }
          >
            Bu alanın çözümleri →
          </Bag>
        </div>
      </Kart>
    );
  }

  if (tur === "cozum") {
    const c = bilgi.cozumler.find((x) => x.id === id);
    if (!c) return null;
    const g = bilgi.gostergeler.find((x) => x.id === c.gosterge);
    return (
      <Kart>
        {c.belirti && (
          <>
            <p className="text-sm text-soluk">Duyacağın söz</p>
            <p className="mt-2 w-fit rounded-3xl rounded-bl-md bg-gumus px-5 py-3 text-lg">
              {c.belirti}
            </p>
          </>
        )}
        <ol className="relative mt-8 space-y-6 before:absolute before:top-5 before:bottom-5 before:left-[1.19rem] before:w-1 before:rounded-full before:bg-hat/70">
          {c.adimlar.map((a, i) => (
            <li key={a} className="relative flex items-center gap-4">
              <span className="grid size-10 flex-none place-items-center rounded-full bg-gece font-semibold text-white">
                {i + 1}
              </span>
              <span className="min-w-0">{a}</span>
            </li>
          ))}
          {g && (
            <li className="relative flex items-center gap-4">
              <span className="grid size-10 flex-none place-items-center rounded-full border-4 border-gece bg-kagit text-gece">
                <Ikon ad="gauge" className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-soluk">İşe yaradı mı?</span>
                <Bag href={adres(kok, `gosterge:${g.id}`)}>{g.ad}</Bag>
              </span>
            </li>
          )}
        </ol>
        <dl className="mt-7 grid gap-4 border-t border-hat/60 pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-soluk">Ne zaman yapılmaz</dt>
            <dd className="mt-0.5">{c.uygun_degil}</dd>
          </div>
          <div>
            <dt className="text-soluk">Bizdeki kanıtı</dt>
            <dd className="mt-0.5">{cozumDuzeyi(v, c.id)}</dd>
          </div>
        </dl>
      </Kart>
    );
  }

  if (tur === "gosterge") {
    const g = bilgi.gostergeler.find((x) => x.id === id);
    if (!g) return null;
    const [ok, soz] = YON[g.yon];
    const son = v.firmalar.flatMap((f) => {
      const o = olcumlerOf(v, f.id, g.id).at(-1);
      return o ? [{ f, o }] : [];
    });
    return (
      <Kart>
        <Formul g={g} />
        <div className="mt-7 flex items-center gap-4">
          <span className="grid size-12 flex-none place-items-center rounded-full border-2 border-gece text-gece">
            <Ikon ad={ok} />
          </span>
          <p>
            <span className="block font-semibold">{soz}</span>
            <span className="text-sm text-soluk">
              {g.tazelik_gun} günde bir yenilenir
            </span>
          </p>
        </div>
        {son.length > 0 && (
          <ul className="mt-6 divide-y divide-hat/60 border-t border-hat/60 text-sm">
            {son.map(({ f, o }) => (
              <li key={f.id} className="flex justify-between gap-4 py-3">
                <Link
                  href={`/panel/${f.id}`}
                  className="min-w-0 break-words underline-offset-4 hover:underline"
                >
                  {f.ad}
                </Link>
                <span className="shrink-0 text-right">
                  <b>{sayiYaz(o.deger)}</b> {g.birim}
                  <span className="block text-soluk">{tarihYaz(o.tarih)}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Kart>
    );
  }

  if (tur === "evre") {
    const e = bilgi.evreler.find((x) => String(x.no) === id);
    if (!e) return null;
    const burada = v.firmalar.filter((f) => evreBul(v, f.id).no === e.no);
    return (
      <Kart>
        <p className="text-lg">{e.anlam}</p>
        <ul className="mt-6 space-y-4">
          {e.olcut.map((o) => (
            <li key={o.is} className="flex items-start gap-4">
              <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full border-2 border-gece-acik" />
              <span className="min-w-0">
                {o.is}
                {(o.basamak ?? 1) > 1 && (
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm text-soluk">
                    <Ikon ad="lock" className="size-4" />
                    Güven {o.basamak}. basamaktan sonra sorulur
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
        {burada.length > 0 && (
          <p className="mt-6 border-t border-hat/60 pt-4 text-sm text-soluk">
            Şu an burada: {burada.map((f) => f.ad).join(", ")}
          </p>
        )}
      </Kart>
    );
  }

  const k = bilgi.ogren?.anla
    .flatMap((g) => g.konular ?? [])
    .find((x) => x.id === id);
  if (!k) return null;
  return (
    <Kart>
      <p className="text-lg">{k.ozet}</p>
      <p className="mt-4 w-fit rounded-3xl rounded-bl-md bg-gumus px-5 py-3 text-lg">
        {k.ornek}
      </p>
    </Kart>
  );
}
