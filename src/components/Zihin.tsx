"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { SurecDurumu, SurecHaritasi } from "@/lib/doktor/ogren";
import { Ikon } from "./panel/ikon";
import { Ok } from "./panel/parcalar";
import s from "./Zihin.module.css";

/**
 * Zihin haritası: ortada "Anlaştık", çevresinde dallar, her dalda
 * çıkabilecek durumlar. Bir duruma dokununca ne yapılacağı açılır ve
 * yolun gittiği dal işaretlenir.
 *
 * İki yerde kullanılır: panelde Erdem için ayrıntılı (`yap`, `soz`,
 * `ozet`), herkese açık sayfada müşteri için sade (`biz`, `siz`).
 */

type Durum = Omit<SurecDurumu, "yap" | "dayanak"> &
  Partial<Pick<SurecDurumu, "yap" | "dayanak">> & {
    biz?: string;
    siz?: string;
  };
export type ZihinHaritasi = Pick<SurecHaritasi, "kok" | "sonlar"> &
  Partial<Pick<SurecHaritasi, "baslik" | "alt" | "ozet" | "not">> & {
    dallar: { ad: string; alt: string; durumlar: Durum[] }[];
    /** Alttaki işaret açıklamaları. */
    isaretler?: { ileri: string; geri: string; don?: string; son: string };
  };

type Suzgec = "" | "yol" | "geri" | "son";
type Yer = [dal: number, durum: number];
type Hedef = number | string;

const SUZGEC: [Suzgec, string][] = [
  ["", "Bütün harita"],
  ["yol", "En iyi yol"],
  ["geri", "Geri dönüşler"],
  ["son", "Sonlar"],
];
const ISARETLER: NonNullable<ZihinHaritasi["isaretler"]> = {
  ileri: "İleri: o dala geç",
  geri: "Geri: o dala dön",
  don: "Kaldığın yerden devam",
  son: "Yolun sonu",
};
const DAYANAK: Record<SurecDurumu["dayanak"], string> = {
  sozlesme: "Sözleşme taslağında yazıyor",
  sistem: "Sistemin kuralı",
  oneri: "Öneri, sözleşmede yok",
};
const kimlik = (i: number, j: number) => `durum-${i + 1}-${j + 1}`;
const sinif = (...a: (string | false | undefined)[]) =>
  a.filter(Boolean).join(" ");

/** Hedef sayıysa dal numarası, değilse yolun sonu ya da özel işaret. */
const sonMu = (h: Hedef) => typeof h === "string" && h !== "don" && h !== "kok";

/** Bu durum, açık olan süzgeçte yanıyor mu? */
function yaniyor(h: ZihinHaritasi, suz: Suzgec, i: number, j: number) {
  const d = h.dallar[i].durumlar[j];
  const hedefler = d.git.map((g) => g.hedef);
  if (suz === "yol") return !!d.ana && i < h.ozet!.yol.maddeler.length;
  if (suz === "geri") {
    return (
      !d.ana &&
      typeof hedefler[0] === "number" &&
      hedefler.some((x) => typeof x === "number" && x <= i + 1)
    );
  }
  return suz !== "son" || hedefler.some(sonMu);
}

/** Dalın sağda mı solda mı durduğu; ilk yarı sağdadır. */
const sagdaki = (n: number) => Math.ceil(n / 2);

/** Çizgiler, ekrandaki gerçek yerlere bakılarak çizilir. */
function ciz(
  kutu: HTMLElement,
  uyar: (i: number, j: number) => boolean,
  secili: Yer | null,
  hedefler: number[],
  odak: boolean,
) {
  const R = kutu.getBoundingClientRect();
  const yer = (e: Element) => {
    const r = e.getBoundingClientRect();
    return {
      sol: r.left - R.left,
      sag: r.right - R.left,
      ust: r.top - R.top,
      alt: r.bottom - R.top,
      x: r.left - R.left + r.width / 2,
      y: r.top - R.top + r.height / 2,
    };
  };
  const genis = matchMedia("(min-width: 1120px)").matches;
  const dallar = [...kutu.querySelectorAll("[data-dal]")];
  const nolar = dallar.map((d) => d.querySelector("[data-no]")!);
  const solda = (i: number) => i >= sagdaki(dallar.length);
  const kok = yer(kutu.querySelector("[data-kok]")!);
  const yollar: string[] = [];
  const ekle = (c: string, d: string, ek = "") =>
    yollar.push(`<path class="${c}" d="${d}"${ek}/>`);

  dallar.forEach((dal, i) => {
    const no = yer(nolar[i]);
    const durumlar = [...dal.querySelectorAll("[data-durum]")];
    const canli = durumlar.some((_, j) => uyar(i, j));
    if (genis) {
      const x = solda(i) ? no.sag : no.sol;
      const orta = (kok.x + x) / 2;
      ekle(
        sinif(s.kol, odak && (canli ? s.acik : s.sonuk)),
        `M${kok.x} ${kok.y}C${orta} ${kok.y} ${orta} ${no.y} ${x} ${no.y}`,
      );
    } else if (nolar[i + 1]) {
      ekle(s.kol, `M${no.x} ${no.alt}V${yer(nolar[i + 1]).ust}`);
    }
    durumlar.forEach((e, j) => {
      const uc = yer(e.querySelector("[data-uc]")!);
      if (uc.sol === uc.sag) return; // kapalı dal
      const c = odak ? (uyar(i, j) ? s.acik : s.sonuk) : "";
      if (genis) {
        const bas = yer(dal.querySelector("[data-bas]")!);
        const [x1, x2] = solda(i) ? [bas.sol, uc.sag] : [bas.sag, uc.sol];
        const orta = (x1 + x2) / 2;
        ekle(c, `M${x1} ${no.y}C${orta} ${no.y} ${orta} ${uc.y} ${x2} ${uc.y}`);
      } else {
        ekle(
          c,
          `M${no.x} ${uc.y - 14}Q${no.x} ${uc.y} ${no.x + 14} ${uc.y}H${yer(e).sol}`,
        );
      }
    });
  });

  if (genis && secili) {
    const bas = yer(nolar[secili[0]]);
    const basSolda = solda(secili[0]);
    const x1 = basSolda ? bas.sag : bas.sol;
    for (const h of hedefler.filter((x) => x !== secili[0] + 1)) {
      const son = yer(nolar[h - 1]);
      const sonSolda = solda(h - 1);
      const x2 = sonSolda ? son.sag + 9 : son.sol - 9;
      const kavis = basSolda === sonSolda ? 70 : 120;
      ekle(
        s.rota,
        `M${x1} ${bas.y}C${x1 + (basSolda ? kavis : -kavis)} ${bas.y} ${x2 + (sonSolda ? kavis : -kavis)} ${son.y} ${x2} ${son.y}`,
        ' marker-end="url(#zihin-ok)"',
      );
    }
  }
  kutu.querySelector("[data-cizgi]")!.innerHTML = yollar.join("");
}

/** Yolun gittiği yerin küçük işareti. */
function Uc({ dal, hedef }: { dal: number; hedef: Hedef }) {
  const tur = sonMu(hedef)
    ? s.son
    : typeof hedef === "number" && hedef > dal + 1 && s.ileri;
  return (
    <span data-uc="" className={sinif(s.uc, tur)}>
      {typeof hedef === "number" ? (
        hedef
      ) : (
        <Ikon
          ad={hedef === "don" ? "undo-2" : hedef === "kok" ? "plus" : "flag"}
        />
      )}
    </span>
  );
}

function Sirali({ maddeler }: { maddeler: string[] }) {
  return (
    <ol>
      {maddeler.map((m, n) => (
        <li key={m}>
          <span>{n + 1}</span>
          <span>{m}</span>
        </li>
      ))}
    </ol>
  );
}

function Detay({
  h,
  yer: [i, j],
  dalaGit,
  kapat,
}: {
  h: ZihinHaritasi;
  yer: Yer;
  dalaGit: (dal: number) => void;
  kapat: () => void;
}) {
  const d = h.dallar[i].durumlar[j];
  return (
    <>
      <p className={s.nerede}>{h.dallar[i].ad}</p>
      <h2>{d.ad}</h2>
      {d.not && <p className={s.ne}>{d.not}</p>}
      {d.yap && <Sirali maddeler={d.yap} />}
      <dl className={s.kim}>
        {[
          ["Biz", d.biz],
          ["Siz", d.siz],
        ].map(
          ([kim, is]) =>
            is && (
              <div key={kim}>
                <dt>{kim}</dt>
                <dd>{is}</dd>
              </div>
            ),
        )}
      </dl>
      {d.soz && (
        <p className={s.soz}>
          <small>Şöyle söyle</small>
          {d.soz}
        </p>
      )}
      <div className={s.git}>
        {d.git.map(({ hedef, not }) => {
          const son = h.sonlar.find((x) => x.id === hedef);
          const alt =
            not ?? son?.alt ?? (hedef === i + 1 ? "Bu dalda kal" : undefined);
          const ic = (
            <>
              <Uc dal={i} hedef={hedef} />
              <span>
                {typeof hedef === "number"
                  ? h.dallar[hedef - 1].ad
                  : (son?.ad ??
                    (hedef === "don"
                      ? "Kaldığın yerden devam"
                      : "Yeni ağaç başlar"))}
                {alt && <small>{alt}</small>}
              </span>
            </>
          );
          return typeof hedef === "number" ? (
            <button key={hedef} type="button" onClick={() => dalaGit(hedef)}>
              {ic}
            </button>
          ) : (
            <div key={hedef}>{ic}</div>
          );
        })}
      </div>
      {d.dayanak && (
        <p className={s.dayanak}>
          {DAYANAK[d.dayanak]}
          {d.belge && `. Belge: ${d.belge}`}
        </p>
      )}
      <button
        type="button"
        className={s.kapat}
        aria-label="Kapat"
        onClick={kapat}
      >
        <span>
          <Ikon ad="x" />
        </span>
      </button>
    </>
  );
}

function Ozet({ h, suz }: { h: ZihinHaritasi; suz: Exclude<Suzgec, ""> }) {
  const ozet = h.ozet!;
  const o = ozet[suz];
  const sonlar =
    suz === "son"
      ? h.sonlar
      : suz === "yol"
        ? h.sonlar.filter((x) => x.id === ozet.yol.son)
        : [];
  return (
    <>
      <h2>{o.baslik}</h2>
      <p className={s.ne}>{o.alt}</p>
      {"maddeler" in o && <Sirali maddeler={o.maddeler} />}
      {sonlar.length > 0 && (
        <div className={s.git}>
          {sonlar.map((x) => (
            <div key={x.id}>
              <Uc dal={0} hedef={x.id} />
              <span>
                {x.ad}
                <small>{x.alt}</small>
              </span>
              {suz === "son" && (
                <span className="flex gap-1">
                  {h.dallar.map(
                    (d, i) =>
                      d.durumlar.some((y) =>
                        y.git.some((g) => g.hedef === x.id),
                      ) && (
                        <span key={d.ad} className={s.uc} title={d.ad}>
                          {i + 1}
                        </span>
                      ),
                  )}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function Zihin({ harita: h }: { harita: ZihinHaritasi }) {
  const [secili, setSecili] = useState<Yer | null>(null);
  const [suz, setSuz] = useState<Suzgec>("");
  const [acik, setAcik] = useState<number[]>([0]);
  const kutu = useRef<HTMLDivElement>(null);

  const odak = !!secili || suz !== "";
  const uyar = (i: number, j: number) =>
    secili ? secili[0] === i && secili[1] === j : yaniyor(h, suz, i, j);
  const hedefler = secili
    ? h.dallar[secili[0]].durumlar[secili[1]].git
        .map((g) => g.hedef)
        .filter((x) => typeof x === "number")
    : [];

  // Her çizimden sonra ve boyut değiştikçe çizgiler yerine oturur.
  useLayoutEffect(() => {
    const k = kutu.current!;
    const yenile = () => ciz(k, uyar, secili, hedefler, odak);
    yenile();
    const olcer = new ResizeObserver(yenile);
    olcer.observe(k);
    return () => olcer.disconnect();
  });

  useEffect(() => {
    const kac = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (secili) setSecili(null);
      else setSuz("");
    };
    addEventListener("keydown", kac);
    return () => removeEventListener("keydown", kac);
  }, [secili]);

  const kapat = () => {
    if (!secili) return;
    document.getElementById(kimlik(...secili))?.focus({ preventScroll: true });
    setSecili(null);
  };
  const dalaGit = (no: number) => {
    flushSync(() => {
      setSecili(null);
      setSuz("");
      setAcik((a) => [...a, no - 1]);
    });
    const e = document.getElementById(`dal-${no}`)!;
    e.scrollIntoView({ block: "nearest" });
    e.focus({ preventScroll: true });
  };

  const dalYaz = (i: number) => {
    const d = h.dallar[i];
    const canli = d.durumlar.some((_, j) => uyar(i, j));
    const hedef = hedefler.includes(i + 1);
    return (
      <section
        key={d.ad}
        data-dal=""
        className={sinif(s.dal, hedef && s.hedef)}
      >
        <button
          id={`dal-${i + 1}`}
          type="button"
          data-bas=""
          aria-expanded={
            acik.includes(i) ||
            (suz !== "" && d.durumlar.some((_, j) => yaniyor(h, suz, i, j)))
          }
          onClick={() =>
            setAcik((a) =>
              a.includes(i) ? a.filter((x) => x !== i) : [...a, i],
            )
          }
          className={sinif(
            s.dalBasi,
            "scroll-mt-4",
            odak && !canli && !hedef && s.sonuk,
          )}
        >
          <span data-no="" className={s.no}>
            {i + 1}
          </span>
          <span>
            <b>{d.ad}</b>
            <small>{d.alt}</small>
          </span>
          <span className={s.say}>
            {d.durumlar.length}
            <Ok />
          </span>
        </button>
        <ul>
          {d.durumlar.map((y, j) => {
            const bu = secili?.[0] === i && secili[1] === j;
            return (
              <li key={y.ad}>
                <button
                  id={kimlik(i, j)}
                  type="button"
                  data-durum=""
                  aria-expanded={bu}
                  onClick={() => setSecili(bu ? null : [i, j])}
                  className={sinif(s.durum, odak && !uyar(i, j) && s.sonuk)}
                >
                  <Uc dal={i} hedef={y.git[0].hedef} />
                  <span>{y.ad}</span>
                </button>
                {bu && (
                  <div className={sinif(s.kart, s.yalnizDar)}>
                    <Detay h={h} yer={[i, j]} dalaGit={dalaGit} kapat={kapat} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    );
  };
  const sira = h.dallar.map((_, i) => i);
  const yarim = sagdaki(h.dallar.length);
  const isaretler = h.isaretler ?? ISARETLER;

  return (
    <div data-genis="">
      {h.ozet && (
        <div className="mx-auto flex max-w-190 flex-wrap items-end justify-between gap-x-8 gap-y-4 min-[1120px]:max-w-none">
          <div>
            <h1 className="text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-[40px]">
              {h.baslik}
            </h1>
            <p className="mt-2 text-soluk">{h.alt}</p>
          </div>
          <div
            role="group"
            aria-label="Haritada neyi göstereyim"
            className="grid w-full grid-cols-2 gap-1 rounded-[26px] bg-[#e8e8ed] p-1 sm:flex sm:w-auto"
          >
            {SUZGEC.map(([deger, ad]) => (
              <button
                key={deger}
                type="button"
                aria-pressed={suz === deger}
                onClick={() => {
                  setSecili(null);
                  setSuz(deger);
                }}
                className="min-h-11 rounded-full px-2 text-[15px] font-medium text-soluk aria-pressed:bg-gece aria-pressed:text-white sm:px-4"
              >
                {ad}
              </button>
            ))}
          </div>
        </div>
      )}

      <div ref={kutu} className={sinif(s.harita, "mt-6", !h.ozet && s.ferah)}>
        <svg className={s.cizgi} aria-hidden="true">
          <defs>
            <marker
              id="zihin-ok"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0 0 10 5 0 10z" className={s.ok} />
            </marker>
          </defs>
          <g data-cizgi="" />
        </svg>
        <div data-kok="" className={s.kok}>
          <div className={sinif(s.top, odak && s.yalnizDar)}>
            <b>{h.kok.ad}</b>
            <span>{h.kok.alt}</span>
          </div>
          {suz !== "" && (
            <div className={sinif(s.kart, !!secili && s.yalnizDar)}>
              <Ozet h={h} suz={suz} />
            </div>
          )}
          {secili && (
            <div className={sinif(s.kart, s.yalnizGenis)} aria-live="polite">
              <Detay h={h} yer={secili} dalaGit={dalaGit} kapat={kapat} />
            </div>
          )}
        </div>
        <div className={sinif(s.yan, s.sag)}>
          {sira.slice(0, yarim).map(dalYaz)}
        </div>
        <div className={sinif(s.yan, s.sol)}>
          {sira.slice(yarim).map(dalYaz)}
        </div>
      </div>

      <footer className="mx-auto mt-6 flex max-w-190 flex-wrap gap-x-7 gap-y-2.5 border-t border-hat pt-4 text-sm text-soluk min-[1120px]:max-w-none">
        {(
          [
            [0, 4, isaretler.ileri],
            [4, 4, isaretler.geri],
            [0, "don", isaretler.don],
            [0, h.sonlar[0].id, isaretler.son],
          ] as const
        ).map(
          ([dal, hedef, ad]) =>
            ad && (
              <span key={ad} className="inline-flex items-center gap-2">
                <Uc dal={dal} hedef={hedef} />
                {ad}
              </span>
            ),
        )}
        {h.not && <p className="max-w-[70ch] basis-full">{h.not}</p>}
      </footer>
    </div>
  );
}
