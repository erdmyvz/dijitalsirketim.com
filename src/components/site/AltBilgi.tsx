import Link from "next/link";
import { WHATSAPP_NUMARASI } from "@/data/icerik";
import Marka from "./Marka";

const BAGLANTILAR = [
  { href: "/yol-haritasi", etiket: "Yol haritası" },
  { href: "/referanslar", etiket: "Yapılan iş" },
  { href: "/sistem", etiket: "Pazarlamacılar için" },
  { href: "/kvkk", etiket: "KVKK" },
  { href: "/gizlilik", etiket: "Gizlilik" },
];

export default function AltBilgi() {
  return (
    <footer className="mt-auto bg-gumus text-[14px] text-soluk">
      <div className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-b border-hat pb-6 text-murekkep">
          <Marka />
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {BAGLANTILAR.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="inline-block py-1.5 hover:underline">
                  {b.etiket}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMARASI}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1.5 hover:underline"
              >
                WhatsApp 0531 995 69 30
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-5 leading-relaxed">
          © {new Date().getFullYear()} Dijital Şirketim, Erdem Yavuz. Görseller
          ve ekranlar temsilidir. Vergi, hukuk ve sağlık konularında ilgili
          uzmana yönlendiririz.
        </p>
      </div>
    </footer>
  );
}
