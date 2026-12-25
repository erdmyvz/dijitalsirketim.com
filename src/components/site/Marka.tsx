import Link from "next/link";

/** Kelime markası: "D" harfi yerine nabız çizgisi taşıyan kare. */
export default function Marka({ ters = false }: { ters?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8 flex-none" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill={ters ? "#bfe9d9" : "#0a5c4d"} />
        <path
          d="M5 17.5h5.2l2.6-8 5 14 2.8-6H27"
          fill="none"
          stroke={ters ? "#06352d" : "#ffffff"}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[17px] font-bold tracking-[-0.02em]">
        Dijital Şirketim
      </span>
    </Link>
  );
}
