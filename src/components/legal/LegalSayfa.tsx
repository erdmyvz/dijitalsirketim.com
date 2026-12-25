import type { ReactNode } from "react";
import AltBilgi from "@/components/site/AltBilgi";
import UstBar from "@/components/site/UstBar";

/**
 * KVKK ve Gizlilik sayfalarının ortak kabuğu: site üst barı, başlık +
 * güncelleme tarihi, okunaklı düz metin ve site alt bilgisi.
 */
export default function LegalSayfa({
  baslik,
  guncellemeTarihi,
  children,
}: {
  baslik: string;
  guncellemeTarihi: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <UstBar />

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-12 sm:px-6 sm:py-16">
        <h1 className="baslik text-[2.6rem] sm:text-[4rem]">
          {baslik}
        </h1>
        <p className="mt-2 text-sm text-soluk">
          Son güncelleme: {guncellemeTarihi}
        </p>

        <div className="mt-8">{children}</div>
      </main>

      <AltBilgi />
    </div>
  );
}

export function Bolum({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-10 text-lg font-semibold tracking-[-0.015em] first:mt-0">
      {children}
    </h2>
  );
}

export function Metin({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 text-[17px] leading-relaxed">
      {children}
    </p>
  );
}

export function Liste({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[17px] leading-relaxed marker:text-soluk">
      {children}
    </ul>
  );
}

export function Baglanti({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className="font-medium text-gece underline underline-offset-4 hover:text-gece-acik">
      {children}
    </a>
  );
}
