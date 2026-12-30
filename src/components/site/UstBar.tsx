import Link from "next/link";
import Marka from "./Marka";

const BAGLANTILAR = [
  { href: "/#alanlar", etiket: "Yedi alan" },
  { href: "/#nasil", etiket: "Nasıl çalışıyoruz" },
  { href: "/yol-haritasi", etiket: "Yol haritası" },
  { href: "/referanslar", etiket: "Yapılan iş" },
  { href: "/#sorular", etiket: "Sorular" },
];

export default function UstBar() {
  return (
    <header className="sticky top-0 z-50 h-14 bg-gece-koyu/90 text-white backdrop-blur-xl">
      <nav
        aria-label="Ana menü"
        className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Marka />
        <div className="hidden items-center gap-9 lg:flex">
          {BAGLANTILAR.map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="text-[14px] text-white/75 transition-colors hover:text-white"
            >
              {b.etiket}
            </Link>
          ))}
        </div>
        <Link
          href="/#gorusme"
          className="flex-none rounded-full bg-white px-4 py-2 text-[14px] font-medium text-gece transition-colors hover:bg-ay"
        >
          Görüşme ayarla
        </Link>
      </nav>
    </header>
  );
}
