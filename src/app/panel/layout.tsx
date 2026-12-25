import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { oturumVarMi } from "@/lib/doktor/oturum";
import { cikisYap } from "./eylemler";

// Panel koyu temada; yazı tipi yalnızca burada yüklenir.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Şirket Doktoru",
  description: "Yönetim paneli",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

/**
 * Panelin dış kabuğu. Oturum denetimi burada YAPILMAZ; her sayfa ve her
 * eylem `oturumZorunlu()` çağırır.
 */
export default async function PanelDuzeni({ children }: LayoutProps<"/panel">) {
  return (
    <div className={`koyu flex min-h-screen flex-col ${jakarta.variable}`}>
      <header className="border-b border-cizgi">
        <div className="mx-auto flex min-h-14 max-w-3xl items-center justify-between px-5">
          <Link href="/panel" className="font-semibold tracking-[-0.01em]">
            Şirket Doktoru
          </Link>
          {(await oturumVarMi()) && (
            <form action={cikisYap}>
              <button className="min-h-11 text-sm text-zinc-400 hover:text-zinc-100">
                Çıkış
              </button>
            </form>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-5 px-5 py-8">
        {children}
      </main>
    </div>
  );
}
