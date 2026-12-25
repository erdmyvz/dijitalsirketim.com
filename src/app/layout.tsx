import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Tek değişken yazı tipi: genişlik ekseni sayesinde başlık geniş, form
// etiketi dar. next/font ile kendi sunucumuzdan servis ediliyor.
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Dijital Şirketim | Reklamdan önce işletme teşhisi",
  description:
    "Yerel işletmeler için işletme teşhisi: müşteriyi nerede kaybettiğinizi sayılarla buluyor, önce o işi yapıyor ve sonucu ölçüyoruz. İlk görüşme ücretsiz.",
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
    title: "Reklamdan önce teşhis | Dijital Şirketim",
    description:
      "İşletmenizin müşteriyi nerede kaybettiğini sayılarla buluyoruz. İlk görüşme ücretsiz.",
    url: SITE_URL,
    siteName: "Dijital Şirketim",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reklamdan önce teşhis | Dijital Şirketim",
    description:
      "İşletmenizin müşteriyi nerede kaybettiğini sayılarla buluyoruz.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`h-full antialiased scroll-smooth ${archivo.variable}`}
    >
      <body className="site min-h-full flex flex-col bg-kagit font-sans text-murekkep">
        {children}
      </body>
    </html>
  );
}
