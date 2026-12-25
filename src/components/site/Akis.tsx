"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AKIS } from "@/data/site";

/**
 * Açılış sahnesi: dağınık yedi parça, sayfa kaydıkça çembere gelip
 * sırayla kenetlenir; en son boşluktaki tek nokta yanar.
 *
 * Kareler `public/akis` içinde hazır resim (y: yatay, d: dikey ekran).
 * İlk kare düz HTML resmi olarak gelir; JavaScript çalışmazsa ya da
 * ziyaretçi hareketi kapattıysa sahne o karede durur.
 */
const SETLER = {
  y: { adet: 90, en: 1600, boy: 1000 },
  d: { adet: 45, en: 720, boy: 1280 },
} as const;

const kareYolu = (set: "y" | "d", i: number) =>
  `/akis/${set}/${String(i).padStart(2, "0")}.webp`;

const sinirla = (n: number) => Math.min(1, Math.max(0, n));

export default function Akis({ children }: { children: ReactNode }) {
  const bolum = useRef<HTMLElement>(null);
  const tuval = useRef<HTMLCanvasElement>(null);
  const giris = useRef<HTMLDivElement>(null);
  const sozler = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const b = bolum.current;
    const c = tuval.current;
    const cizim = c?.getContext("2d");
    if (!b || !c || !cizim) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dikey = window.matchMedia("(orientation: portrait)");
    let set: "y" | "d" = "y";
    let kareler: HTMLImageElement[] = [];
    let simdi = 0;
    let cizilen = -1;
    let istek = 0;
    let bitti = false;

    const ilerleme = () => {
      const k = b.getBoundingClientRect();
      return sinirla(-k.top / (k.height - window.innerHeight));
    };

    /** İstenen kare henüz inmediyse inmiş en yakın kareyi çizer. */
    const enYakin = (i: number) => {
      for (let f = 0; f < kareler.length; f++) {
        for (const j of [i - f, i + f]) {
          const r = kareler[j];
          if (r?.complete && r.naturalWidth) return j;
        }
      }
      return -1;
    };

    const ciz = (i: number) => {
      const j = enYakin(i);
      if (j < 0 || j === cizilen) return;
      const r = kareler[j];
      const o = Math.max(c.width / r.naturalWidth, c.height / r.naturalHeight);
      const en = r.naturalWidth * o;
      const boy = r.naturalHeight * o;
      cizim.drawImage(r, (c.width - en) / 2, (c.height - boy) / 2, en, boy);
      cizilen = j;
    };

    const yazilar = (p: number) => {
      const g = giris.current;
      if (g) {
        const s = 1 - sinirla(p / 0.12);
        g.style.opacity = String(s);
        g.style.transform = `translateY(${(1 - s) * -40}px)`;
        g.style.visibility = s === 0 ? "hidden" : "visible";
      }
      AKIS.forEach((a, i) => {
        const el = sozler.current[i];
        if (!el) return;
        const s = Math.min(
          sinirla((p - a.bas) / 0.05),
          sinirla((a.son - p) / 0.05),
        );
        el.style.opacity = String(s);
        el.style.transform = `translateY(${(1 - s) * 16}px)`;
      });
    };

    const kare = () => {
      istek = 0;
      const p = ilerleme();
      const hedef = sinirla((p - 0.03) / 0.87) * (kareler.length - 1);
      simdi += (hedef - simdi) * 0.22;
      if (Math.abs(hedef - simdi) < 0.4) simdi = hedef;
      ciz(Math.round(simdi));
      yazilar(p);
      if (simdi !== hedef) iste();
    };
    const iste = () => {
      if (!istek) istek = requestAnimationFrame(kare);
    };

    /** Önce seyrek kareler: hızlı kaydıran da boşluk görmesin. */
    const indir = async () => {
      const buSet = kareler;
      const sira: number[] = [];
      for (const adim of [8, 4, 2, 1]) {
        for (let i = 0; i < buSet.length; i += adim) {
          if (!sira.includes(i)) sira.push(i);
        }
      }
      const isci = async () => {
        for (let i = sira.shift(); i !== undefined; i = sira.shift()) {
          if (bitti || kareler !== buSet) return;
          const r = buSet[i];
          await new Promise<void>((tamam) => {
            r.onload = r.onerror = () => tamam();
            r.src = kareYolu(set, i);
          });
          iste();
        }
      };
      await Promise.all(Array.from({ length: 6 }, isci));
    };

    const boyutla = () => {
      const yeni = dikey.matches ? "d" : "y";
      if (yeni !== set || kareler.length === 0) {
        set = yeni;
        kareler = Array.from({ length: SETLER[set].adet }, () => new Image());
        void indir();
      }
      const o = Math.min(window.devicePixelRatio || 1, 2);
      const s = SETLER[set];
      // Tuvali kaynaktan büyük tutmak netlik kazandırmaz, belleği yorar.
      const k = Math.min(
        o,
        Math.max(s.en / c.clientWidth, s.boy / c.clientHeight, 1),
      );
      c.width = Math.round(c.clientWidth * k);
      c.height = Math.round(c.clientHeight * k);
      cizilen = -1;
      iste();
    };

    boyutla();
    window.addEventListener("scroll", iste, { passive: true });
    window.addEventListener("resize", boyutla);
    return () => {
      bitti = true;
      cancelAnimationFrame(istek);
      window.removeEventListener("scroll", iste);
      window.removeEventListener("resize", boyutla);
    };
  }, []);

  return (
    <section
      ref={bolum}
      className="relative -mt-14 h-[480svh] bg-gece-koyu text-white motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <picture>
          <source media="(orientation: portrait)" srcSet={kareYolu("d", 0)} />
          {/* Düz img: tuvaldeki kare setinin ilk dosyasıyla aynı, iki kez inmesin. */}
          <img
            src={kareYolu("y", 0)}
            alt=""
            width={1600}
            height={1000}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <canvas
          ref={tuval}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />
        <div
          ref={giris}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 pt-14 text-center"
        >
          {children}
        </div>
        <div className="absolute inset-x-0 bottom-[11svh] px-6 sm:bottom-[8svh] motion-reduce:hidden">
          <div className="relative h-24">
            {AKIS.map((a, i) => (
              <p
                key={a.metin}
                ref={(el) => {
                  sozler.current[i] = el;
                }}
                style={{ opacity: 0 }}
                className="baslik absolute inset-x-0 bottom-0 text-center text-[1.75rem] sm:text-[3.25rem]"
              >
                {a.metin}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
