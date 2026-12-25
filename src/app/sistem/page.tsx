import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Kitleler from "@/components/Kitleler";
import Ajanlar from "@/components/Ajanlar";
import Moduller from "@/components/Moduller";
import Program from "@/components/Program";
import Durum from "@/components/Durum";
import Gorusme from "@/components/Gorusme";
import Sss from "@/components/Sss";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pazarlama sistemi ve program | Dijital Şirketim",
  description:
    "Dijital pazarlama işi yapanlar için dört ajan, beş modül ve altı başlıklı program. Kurulum sürüyor; ekranlar örnek veriyle hazırlandı.",
  alternates: { canonical: "/sistem" },
};

/**
 * Aralık 2026'ya kadarki ana sayfa. İşletme sahibine giden yeni ana
 * sayfadan ayrıldı; içerik silinmedi, adresi değişti.
 */
export default function SistemSayfasi() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Kitleler />
        <Ajanlar />
        <Moduller />
        <Program />
        <Durum />
        <Gorusme />
        <Sss />
      </main>
      <Footer />
    </>
  );
}
