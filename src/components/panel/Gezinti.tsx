"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Gezinti() {
  const yol = usePathname();
  const bolum = ["/panel/surec", "/panel/ogren"].find((b) => yol.startsWith(b));
  return (
    <nav aria-label="Panel" className="flex gap-1 rounded-full bg-gumus p-1">
      {[
        ["/panel", "Firmalar"],
        ["/panel/surec", "Süreç"],
        ["/panel/ogren", "Öğren"],
      ].map(([href, ad]) => {
        const simdi = href === (bolum ?? "/panel");
        return (
          <Link
            key={href}
            href={href}
            aria-current={simdi ? "page" : undefined}
            className={`inline-flex min-h-10 items-center rounded-full px-2.5 text-sm min-[360px]:px-3 sm:px-4 font-semibold transition-colors ${
              simdi ? "bg-gece text-white" : "text-soluk hover:text-murekkep"
            }`}
          >
            {ad}
          </Link>
        );
      })}
    </nav>
  );
}
