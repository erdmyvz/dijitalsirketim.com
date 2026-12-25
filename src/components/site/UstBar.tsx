import Link from "next/link";
import Marka from "./Marka";

const BAGLANTILAR = [
  { href: "/#nasil", etiket: "Nasıl çalışıyoruz" },
  { href: "/#isler", etiket: "Neler yapıyoruz" },
  { href: "/referanslar", etiket: "Yapılan iş" },
  { href: "/#sorular", etiket: "Sorular" },
];

export default function UstBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-hat bg-kagit/95 backdrop-blur">
      <nav
        aria-label="Ana menü"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <Marka />
        <div className="hidden items-center gap-7 lg:flex">
          {BAGLANTILAR.map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="text-[15px] text-soluk underline-offset-4 hover:text-murekkep hover:underline"
            >
              {b.etiket}
            </Link>
          ))}
        </div>
        <Link
          href="/#gorusme"
          className="flex-none rounded-lg bg-cam px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-cam-koyu"
        >
          Görüşme ayarla
        </Link>
      </nav>
    </header>
  );
}
