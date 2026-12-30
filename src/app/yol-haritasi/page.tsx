import type { Metadata } from "next";
import Link from "next/link";
import Zihin from "@/components/Zihin";
import AltBilgi from "@/components/site/AltBilgi";
import UstBar from "@/components/site/UstBar";
import { YOL } from "@/data/site";

export const metadata: Metadata = {
  title: "Yol haritası | Dijital Şirketim",
  description:
    "Teklifi imzaladıktan sonra ne olur? Hazırlıktan ölçüme altı adım: her durumda biz ne yapıyoruz, siz ne yapıyorsunuz.",
  alternates: { canonical: "/yol-haritasi" },
};

/** Müşterinin anlaşmadan sonra yaşayacakları; metin `src/data/site.ts`. */
export default function YolHaritasiSayfasi() {
  return (
    <>
      <UstBar />
      <main className="flex-1">
        <section className="overflow-hidden bg-gumus pb-20 sm:pb-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="pb-8 pt-16 text-center sm:pb-12 sm:pt-24">
              <h1 className="baslik mx-auto max-w-[14ch] text-[2.9rem] sm:text-[5rem]">
                Anlaştıktan sonra ne oluyor?
              </h1>
              <p className="mx-auto mt-5 max-w-[46ch] text-balance text-[19px] leading-relaxed text-soluk sm:text-[23px]">
                Bu iş kolay değil. Yanlış sırayla yapılınca para boşa gidiyor.
                Her adım bu yüzden baştan belli.
              </p>
              <p className="mt-6 text-balance text-[17px] font-medium">
                Bir duruma dokunun: biz ne yapıyoruz, siz ne yapıyorsunuz.
              </p>
            </div>
            <Zihin harita={YOL} />
          </div>
        </section>

        <section className="bg-gece-koyu text-center text-white">
          <div className="mx-auto max-w-[1120px] px-5 py-24 sm:px-8 sm:py-32">
            <h2 className="baslik text-[2.6rem] sm:text-[4.5rem]">
              İlk adım yarım saat.
            </h2>
            <p className="mx-auto mt-5 max-w-[42ch] text-balance text-[19px] leading-relaxed text-ay sm:text-[23px]">
              Görüşme ücretsiz. Gördüğümüz ilk sorunu size yazılı gönderiyoruz.
            </p>
            <Link
              href="/#gorusme"
              className="mt-9 inline-flex min-h-13 items-center rounded-full bg-white px-7 text-[17px] font-medium text-gece transition-colors hover:bg-ay"
            >
              Ücretsiz görüşme ayarla
            </Link>
          </div>
        </section>
      </main>
      <AltBilgi />
    </>
  );
}
