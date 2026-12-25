import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Tek değişken yazı tipi: optik boy ekseni sayesinde büyük başlık ile
// küçük metin ayrı çizilir. next/font ile kendi sunucumuzdan gelir.
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Dijital Şirketim | İşletmenizin bütün işi tek noktada",
  description:
    "Müşteri bulmaktan ekibe kadar yedi alanın hepsine bakıyor, sorunları tek listede sırayla çözüyor ve sonucu ölçüyoruz. İlk görüşme ücretsiz.",
  keywords: [
    "işletme teşhisi",
    "işletme danışmanlığı",
    "yerel işletme pazarlama",
    "Google işletme kaydı düzeltme",
    "müşteri bulma",
  ],
  authors: [{ name: "Erdem Yavuz" }],
  creator: "Erdem Yavuz",
  // Google Search Console mülk doğrulaması — gizli bir değer değil,
  // <meta> etiketi olarak yayınlanması gerekiyor.
  verification: {
    google: "_4SX-X-Csl2xN44SE9qQJXDNEgzoVJwDsnliIHebBw4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "İşletmenizin bütün işi tek noktada | Dijital Şirketim",
    description:
      "Yedi alan, tek liste, atlanan iş yok. İlk görüşme ücretsiz.",
    url: SITE_URL,
    siteName: "Dijital Şirketim",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "İşletmenizin bütün işi tek noktada | Dijital Şirketim",
    description:
      "Yedi alan, tek liste, atlanan iş yok.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`h-full antialiased scroll-smooth ${inter.variable}`}
    >
      <body className="site min-h-full flex flex-col bg-kagit font-sans text-murekkep">
        {children}
      </body>
    </html>
  );
}
