import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Zihin from "@/components/panel/Zihin";
import { veriOku } from "@/lib/doktor/depo";
import { oturumZorunlu } from "@/lib/doktor/oturum";

/** Süreç: anlaşmadan sonra çıkabilecek bütün durumların haritası. */
export default async function SurecSayfasi() {
  await oturumZorunlu();
  const { surec } = (await veriOku()).bilgi;
  if (!surec) notFound();
  if (!surec.harita) redirect("/panel/surec/once");
  return (
    <>
      <Link
        href="/panel/surec/once"
        className="-mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gece-acik underline-offset-4 hover:underline"
      >
        ← Anlaşmadan önce: müşteri bulma
      </Link>
      <Zihin harita={surec.harita} />
    </>
  );
}
