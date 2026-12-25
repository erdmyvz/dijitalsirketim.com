import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Sonuc } from "@/lib/doktor/kurallar";

/** Panel ekranlarının küçük ortak parçaları. */

export const ALAN =
  "w-full min-h-11 rounded-xl border border-hat bg-kagit px-4 py-2.5 text-base text-murekkep placeholder:text-soluk/60 outline-none transition-colors focus:border-gece-acik focus-visible:ring-2 focus-visible:ring-gece-acik/20";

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
  id,
  children,
}: {
  baslik?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 rounded-3xl bg-kagit p-5 sm:p-7">
      {baslik && (
        <h2 className="mb-4 text-xl font-semibold tracking-[-0.02em]">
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
      <span className="mb-1.5 block text-sm font-medium">{etiket}</span>
      {children}
      {ipucu && (
        <span className="mt-1.5 block text-sm text-soluk">{ipucu}</span>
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
          className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl border border-hat bg-kagit px-3 text-sm has-checked:border-gece has-checked:bg-gece has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-gece-acik/40"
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

/** Açılır satırın oku; `group` sınıflı <details> içinde döner. */
export function Ok() {
  return (
    <svg
      viewBox="0 0 12 12"
      className="size-3 flex-none transition-transform group-open:rotate-180"
      aria-hidden="true"
    >
      <path
        d="m2.5 4.5 3.5 3.5 3.5-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Dugme(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className="inline-flex min-h-11 items-center justify-center rounded-full border border-hat px-5 text-sm font-semibold transition-colors hover:border-soluk"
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
          className="inline-flex min-h-11 items-center text-sm text-soluk hover:text-murekkep"
        >
          ← {geri.etiket}
        </Link>
      )}
      <h1 className="break-words text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
        {baslik}
      </h1>
      {alt && <p className="mt-1.5 text-soluk">{alt}</p>}
    </div>
  );
}
