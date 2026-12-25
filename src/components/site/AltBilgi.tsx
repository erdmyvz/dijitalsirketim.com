import Link from "next/link";
import { WHATSAPP_NUMARASI } from "@/data/icerik";
import Marka from "./Marka";

const BAGLANTILAR = [
  [
    { href: "/#nasil", etiket: "Nasıl çalışıyoruz" },
    { href: "/#isler", etiket: "Neler yapıyoruz" },
    { href: "/referanslar", etiket: "Yapılan iş" },
    { href: "/#sorular", etiket: "Sorular" },
  ],
  [
    { href: "/kvkk", etiket: "KVKK aydınlatma metni" },
    { href: "/gizlilik", etiket: "Gizlilik ve çerez politikası" },
    { href: "/sistem", etiket: "Pazarlamacılar için sistem ve program" },
  ],
];

export default function AltBilgi() {
  return (
    <footer className="ters mt-auto bg-cam-koyu text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Marka ters />
            <p className="mt-4 max-w-xs leading-relaxed text-nane">
              Reklamdan önce teşhis.
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-white/80">
              Erdem Yavuz
              <br />
              <a
                href={`https://wa.me/${WHATSAPP_NUMARASI}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white"
              >
                WhatsApp: 0531 995 69 30
              </a>
            </p>
          </div>
          {BAGLANTILAR.map((grup, i) => (
            <ul key={i} className="space-y-3 text-[15px]">
              {grup.map((b) => (
                <li key={b.href}>
                  <Link
                    href={b.href}
                    className="text-white/80 underline-offset-4 hover:text-white hover:underline"
                  >
                    {b.etiket}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="mt-12 text-sm text-white/65">
          © {new Date().getFullYear()} Dijital Şirketim. Vergi, hukuk ve sağlık
          konularında tavsiye vermez; ilgili uzmana yönlendiririz.
        </p>
      </div>
    </footer>
  );
}
