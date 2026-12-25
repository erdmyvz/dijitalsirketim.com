import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Sonuc } from "@/lib/doktor/kurallar";

/** Panel ekranlarının küçük ortak parçaları. */

export const ALAN =
  "w-full min-h-11 rounded-xl border border-cizgi bg-zemin px-4 py-2.5 text-base text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500/30";

const tarihBicimi = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export const tarihYaz = (t: string) => tarihBicimi.format(new Date(t));

const sayiBicimi = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
export const sayiYaz = (n: number) => sayiBicimi.format(n);

export const SONUC_ADI: Record<Sonuc, string> = {
  acik: "sürüyor",
  ise_yaradi: "işe yaradı",
  yaramadi: "işe yaramadı",
  belirsiz: "belirsiz",
};
export const GUVEN_ADI = {
  olcum: "ölçüm",
  beyan: "beyan",
  tahmin: "tahmin",
} as const;

export function Kart({
  baslik,
  vurgulu = false,
  children,
}: {
  baslik?: string;
  vurgulu?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`rounded-2xl border p-5 sm:p-6 ${
        vurgulu ? "border-altin/50 bg-altin/[0.06]" : "border-cizgi bg-yuzey"
      }`}
    >
      {baslik && (
        <h2
          className={`mb-4 font-semibold ${vurgulu ? "text-altin" : "text-zinc-300"}`}
        >
          {baslik}
        </h2>
      )}
      {children}
    </section>
  );
}

export function Satir({
  etiket,
  ipucu,
  children,
}: {
  etiket: string;
  ipucu?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-zinc-300">
        {etiket}
      </span>
      {children}
      {ipucu && (
        <span className="mt-1.5 block text-sm text-zinc-400">{ipucu}</span>
      )}
    </label>
  );
}

/** Yan yana seçenekler; parmakla seçilecek kadar büyük. */
export function Secenekler({
  ad,
  secenekler,
  secili,
}: {
  ad: string;
  secenekler: readonly (readonly [deger: string, etiket: string])[];
  secili?: string;
}) {
  return (
    <div className="flex gap-2">
      {secenekler.map(([deger, etiket]) => (
        <label
          key={deger}
          className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl border border-cizgi px-3 text-sm text-zinc-300 has-checked:border-indigo-500 has-checked:bg-indigo-500/15 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-indigo-500/50"
        >
          <input
            type="radio"
            name={ad}
            value={deger}
            defaultChecked={secili === deger}
            required
            className="sr-only"
          />
          {etiket}
        </label>
      ))}
    </div>
  );
}

export function Dugme(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className="inline-flex min-h-11 items-center justify-center rounded-full border border-cizgi px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500"
    />
  );
}

export function Ust({
  geri,
  baslik,
  alt,
}: {
  geri?: { href: string; etiket: string };
  baslik: string;
  alt?: string;
}) {
  return (
    <div>
      {geri && (
        <Link
          href={geri.href}
          className="inline-flex min-h-11 items-center text-sm text-zinc-400 hover:text-zinc-100"
        >
          ← {geri.etiket}
        </Link>
      )}
      <h1 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
        {baslik}
      </h1>
      {alt && <p className="mt-1.5 text-zinc-400">{alt}</p>}
    </div>
  );
}
