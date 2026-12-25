"use client";

import { BELIRTI_GRUPLARI, BELIRTILER } from "@/data/site";
import { useBelirti } from "./BelirtiSaglayici";

/**
 * Sayfanın imzası: ziyaretçi derdini kendi cümlesiyle seçer, kâğıt
 * nereye bakacağımızı ve hangi sayıyı ölçeceğimizi gösterir. Puan ya da
 * teşhis üretmez; görüşmenin nasıl geçeceğini önceden yaşatır.
 */
export default function OnMuayene() {
  const { belirtiId, biliyor, sec, cevapla } = useBelirti();
  const secili = BELIRTILER.find((b) => b.id === belirtiId) ?? BELIRTILER[0];
  const grup =
    BELIRTI_GRUPLARI.find((g) => g.belirtiler.includes(secili)) ??
    BELIRTI_GRUPLARI[0];

  const satirlar = [
    ["Önce bakacağımız yer", secili.bakilan],
    ["Size ilk sorumuz", secili.soru],
    ["Ölçeceğimiz sayı", secili.sayi],
    ["Buna uyan ilk iş", secili.is],
  ];

  return (
    <section
      aria-labelledby="on-muayene-baslik"
      className="overflow-hidden rounded-xl border border-hat bg-kagit shadow-[0_24px_60px_-28px_rgba(6,53,45,0.45)]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-hat px-5 py-4 sm:px-7">
        <h2 id="on-muayene-baslik" className="text-lg font-bold tracking-[-0.01em]">
          Ön muayene: en çok hangisi sizi yoruyor?
        </h2>
        <p className="dar text-[15px] text-soluk">Seçiminiz kaydedilmez</p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
        <div className="border-b border-hat p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-3 gap-1 rounded-lg bg-sis p-1">
            {BELIRTI_GRUPLARI.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={g.id === grup.id}
                onClick={() => sec(g.belirtiler[0].id)}
                className={`dar min-h-11 rounded-md px-1.5 py-2 text-[15px] font-semibold leading-tight transition-colors ${
                  g.id === grup.id
                    ? "bg-kagit text-murekkep shadow-sm"
                    : "text-soluk hover:text-murekkep"
                }`}
              >
                {g.ad}
              </button>
            ))}
          </div>

          <fieldset className="mt-4">
            <legend className="sr-only">Belirti seçin</legend>
            <div className="grid gap-2">
              {grup.belirtiler.map((b) => (
                <label
                  key={b.id}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-hat px-4 py-3 text-[16px] leading-snug transition-colors hover:border-cam has-[:checked]:border-cam has-[:checked]:bg-sis has-[:checked]:font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cam-acik"
                >
                  <input
                    type="radio"
                    name="belirti-secimi"
                    value={b.id}
                    checked={b.id === secili.id}
                    onChange={() => sec(b.id)}
                    className="h-4 w-4 flex-none accent-cam"
                  />
                  {b.metin}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="p-5 sm:p-7">
          <dl aria-live="polite" className="divide-y divide-hat">
            {satirlar.map(([ad, deger]) => (
              <div
                key={ad}
                className="grid gap-x-5 gap-y-0.5 py-3 first:pt-0 sm:grid-cols-[9.5rem_minmax(0,1fr)]"
              >
                <dt className="dar text-[15px] leading-6 text-soluk">{ad}</dt>
                <dd className="text-[16px] font-medium leading-6">{deger}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-3 rounded-lg bg-sis p-4">
            <p className="text-[16px] font-semibold leading-snug">
              Bu sayıyı bugün söyleyebiliyor musunuz?
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {(
                [
                  ["evet", "Evet"],
                  ["hayir", "Hayır"],
                ] as const
              ).map(([id, ad]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={biliyor === id}
                  onClick={() => cevapla(id)}
                  className={`min-h-11 rounded-lg border px-5 text-[15px] font-semibold transition-colors ${
                    biliyor === id
                      ? "border-cam bg-cam text-white"
                      : "border-hat bg-kagit hover:border-cam"
                  }`}
                >
                  {ad}
                </button>
              ))}
              <p
                aria-live="polite"
                className="basis-full pt-1 text-[15px] leading-snug text-soluk sm:min-h-6"
              >
                {biliyor === "evet" &&
                  "Güzel. Görüşmede doğrudan bu sayıdan başlarız."}
                {biliyor === "hayir" &&
                  "O zaman ilk iş bu sayıyı tutmaya başlamak olur."}
              </p>
            </div>
          </div>

          <a
            href="#gorusme"
            className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-cam px-6 text-[16px] font-semibold text-white transition-colors hover:bg-cam-koyu"
          >
            Bu konuda görüşme ayarla
          </a>
        </div>
      </div>
    </section>
  );
}
