import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";

// Eski sayfanın yazı tipleri yalnızca burada yükleniyor; ana sayfa
// bunları indirmiyor.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

export default function SistemLayout({ children }: LayoutProps<"/sistem">) {
  return (
    <div
      className={`koyu flex min-h-screen flex-col ${jakarta.variable} ${newsreader.variable}`}
    >
      {children}
    </div>
  );
}
