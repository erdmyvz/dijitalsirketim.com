import Link from "next/link";

/** Ş: yol ve altındaki tek nokta. Tek renk, bulunduğu yazının rengi. */
export function Isaret({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="12 8 40 52" className={className} aria-hidden="true">
      <path
        d="M44.5 13H26a7.4 7.4 0 0 0 0 14.8h12a7.4 7.4 0 0 1 0 14.8H19.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="53.4" r="4.6" fill="currentColor" />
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
