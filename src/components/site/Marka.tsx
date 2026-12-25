import Link from "next/link";

/** Halka ve onu tamamlayan son nokta. Tek renk, bulunduğu yazının rengi. */
export function Isaret({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="7.8 7.8 48.4 48.4" className={className} aria-hidden="true">
      <path
        d="M51.83 29.39A20 20 0 1 1 34.61 12.17"
        fill="none"
        stroke="currentColor"
        strokeWidth="8.4"
        strokeLinecap="round"
      />
      <circle cx="46.14" cy="17.86" r="5.5" fill="currentColor" />
    </svg>
  );
}

export default function Marka() {
  return (
    <Link href="/" className="inline-flex items-center gap-2">
      <Isaret className="h-6 w-auto flex-none" />
      <span className="text-[17px] font-semibold tracking-[-0.022em]">
        Dijital Şirketim
      </span>
    </Link>
  );
}
