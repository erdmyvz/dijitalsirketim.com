import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Kitleler from "@/components/Kitleler";
import Ajanlar from "@/components/Ajanlar";
import Moduller from "@/components/Moduller";
import Program from "@/components/Program";
import Durum from "@/components/Durum";
import ReferansGirisi from "@/components/ReferansGirisi";
import Gorusme from "@/components/Gorusme";
import Sss from "@/components/Sss";
import Footer from "@/components/Footer";

export default function AnaSayfa() {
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
        <ReferansGirisi />
        <Gorusme />
        <Sss />
      </main>
      <Footer />
    </>
  );
}
