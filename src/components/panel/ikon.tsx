import { IKONLAR } from "./ikonlar";

/** Çizimler `ikonlar.ts` içinde sabittir; dışarıdan metin girmez. */
const cizim = (ad: string) => ({
  __html: IKONLAR[ad] ?? IKONLAR.lightbulb,
});

export function Ikon({
  ad,
  className = "size-6",
}: {
  ad: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-none ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={cizim(ad)}
    />
  );
}

/** Başka bir çizimin içine, verilen merkeze yerleşen simge. */
export function IcIkon({
  ad,
  x,
  y,
  boy,
}: {
  ad: string;
  x: number;
  y: number;
  boy: number;
}) {
  return (
    <svg
      x={x - boy / 2}
      y={y - boy / 2}
      width={boy}
      height={boy}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={cizim(ad)}
    />
  );
}
