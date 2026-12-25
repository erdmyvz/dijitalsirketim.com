"use client";

import { useEffect, useRef, useState } from "react";
import { ADIMLAR } from "@/data/site";
import { Ekran, Telefon } from "./Ekranlar";

/**
 * Dört adım. Geniş ekranda telefon sabit durur, okunan adıma göre
 * ekranı değişir; dar ekranda her adımın altında kendi telefonu var.
 */
export default function Adimlar() {
  const [aktif, setAktif] = useState(0);
  const liste = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const g = new IntersectionObserver(
      (girisler) => {
        for (const x of girisler) {
          if (x.isIntersecting) {
            setAktif(Number((x.target as HTMLElement).dataset.sira));
          }
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    for (const el of liste.current?.children ?? []) g.observe(el);
    return () => g.disconnect();
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-16">
      <ol ref={liste}>
        {ADIMLAR.map((a, i) => (
          <li
            key={a.ad}
            data-sira={i}
            className={`flex flex-col justify-center py-10 transition-opacity duration-500 lg:min-h-[78vh] lg:py-0 ${
              i === aktif ? "" : "lg:opacity-25"
            }`}
          >
            <h3 className="baslik text-[2.75rem] sm:text-[4.5rem]">{a.ad}</h3>
            <p className="mt-4 max-w-md text-[19px] leading-relaxed text-soluk sm:text-[21px]">
              {a.is}
            </p>
            <div className="mt-9 flex justify-center lg:hidden">
              <Telefon>
                <Ekran sira={i} />
              </Telefon>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] items-center justify-center">
          <Telefon>
            {ADIMLAR.map((a, i) => (
              <div
                key={a.ad}
                className={`absolute inset-0 transition-all duration-700 ease-[var(--ease-apple)] ${
                  i === aktif ? "opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <Ekran sira={i} />
              </div>
            ))}
          </Telefon>
        </div>
      </div>
    </div>
  );
}
