import Link from "next/link";
import Reveal from "./Reveal";
import { REFERANSLAR } from "@/data/referanslar";

/**
 * Ana sayfadaki kısa referans bloğu. Burada iş anlatılmıyor — sadece
 * /referanslar sayfasına kapı açıyor. Anlatının tamamı orada.
 *
 * Referans yoksa blok hiç çizilmiyor: boş bir "Referanslar" başlığı,
 * olmayan bir şeyi varmış gibi gösterir.
 */
export default function ReferansGirisi() {
  if (REFERANSLAR.length === 0) return null;

  const ilk = REFERANSLAR[0];

  return (
    <section id="referanslar" className="scroll-mt-20 border-t border-cizgi">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="etiket text-zinc-500">Referanslar</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-balance sm:text-4xl">
            Anlatmak yerine gösterelim
          </h2>
          <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-zinc-400">
            {ilk.isletme} için yapılan işin tamamı — yanlış işletme
            kayıtlarının düzeltilmesinden çok kanallı müşteri akışına kadar —
            adım adım yazıldı. Sonuç rakamı yok: ölçüm bitince eklenecek.
          </p>
          <Link
            href="/referanslar"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-cizgi bg-yuzey px-6 py-3 text-sm font-semibold transition-colors hover:border-zinc-600 hover:bg-yuzey-2"
          >
            Çalışmayı incele
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
