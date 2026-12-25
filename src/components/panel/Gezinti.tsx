"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Gezinti() {
  const ogren = usePathname().startsWith("/panel/ogren");
  return (
    <nav aria-label="Panel" className="flex gap-1 rounded-full bg-gumus p-1">
      {[
        ["/panel", "Firmalar", !ogren],
        ["/panel/ogren", "Öğren", ogren],
      ].map(([href, ad, simdi]) => (
        <Link
          key={String(href)}
          href={String(href)}
          aria-current={simdi ? "page" : undefined}
          className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
            simdi ? "bg-gece text-white" : "text-soluk hover:text-murekkep"
          }`}
        >
          {ad}
        </Link>
      ))}
    </nav>
  );
}
