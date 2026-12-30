import type { Metadata } from "next";
import Link from "next/link";
import Gezinti from "@/components/panel/Gezinti";
import { Isaret } from "@/components/site/Marka";
import { oturumVarMi } from "@/lib/doktor/oturum";
import { cikisYap } from "./eylemler";

export const metadata: Metadata = {
  title: "Panel",
  description: "Yönetim paneli",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

/**
 * Panelin dış kabuğu. Oturum denetimi burada YAPILMAZ; her sayfa ve her
 * eylem `oturumZorunlu()` çağırır.
 */
export default async function PanelDuzeni({ children }: LayoutProps<"/panel">) {
  const icerde = await oturumVarMi();
  return (
    <div className="flex min-h-screen flex-col bg-gumus">
      <header className="bg-kagit">
        <div className="mx-auto flex min-h-14 max-w-5xl items-center justify-between px-5">
          <Link
            href="/panel"
            className="inline-flex min-h-11 items-center gap-2 font-semibold tracking-[-0.02em]"
          >
            <Isaret className="h-6 w-auto flex-none" />
            <span className={icerde ? "sr-only sm:not-sr-only" : undefined}>
              Dijital Şirketim{" "}
              <span className="font-normal text-soluk">Panel</span>
            </span>
          </Link>
          {icerde && <Gezinti />}
          {icerde && (
            <form action={cikisYap}>
              <button className="min-h-11 text-sm text-soluk hover:text-murekkep">
                Çıkış
              </button>
            </form>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-5 px-5 py-8 has-data-genis:max-w-7xl">
        {children}
      </main>
    </div>
  );
}
