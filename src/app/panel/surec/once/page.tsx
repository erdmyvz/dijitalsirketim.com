import Link from "next/link";
import { notFound } from "next/navigation";
import Yolculuk from "@/components/panel/Yolculuk";
import { veriOku } from "@/lib/doktor/depo";
import { oturumZorunlu } from "@/lib/doktor/oturum";

/** Anlaşmadan önce: müşteriyi bulmaktan iknaya, tek yolda dört durak. */
export default async function OnceSayfasi() {
  await oturumZorunlu();
  const { surec } = (await veriOku()).bilgi;
  if (!surec) notFound();
  return (
    <>
      {surec.harita && (
        <Link
          href="/panel/surec"
          className="-mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gece-acik underline-offset-4 hover:underline"
        >
          Anlaşmadan sonra: bütün harita →
        </Link>
      )}
      <Yolculuk surec={surec} />
    </>
  );
}
