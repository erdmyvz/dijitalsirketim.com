import { basvuruYaz } from "@/app/panel/eylemler";
import type { Basvuru } from "@/lib/doktor/depo";
import Form from "./Form";
import { Kart } from "./parcalar";

/** Sitedeki görüşme formundan gelenler; aranınca listeden iner. */

const zamanBicimi = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Istanbul",
});

function Basvuran({ b }: { b: Basvuru }) {
  return (
    <li className="border-t border-cizgi pt-4 first:border-0 first:pt-0">
      <p className="text-lg font-semibold tracking-[-0.01em] break-words">
        {b.ad_soyad}
      </p>
      <p className="mt-0.5 text-sm text-zinc-400">
        {zamanBicimi.format(new Date(b.created_at))}
        {b.referans_kodu && ` · ${b.referans_kodu}`}
      </p>
      {b.isletme && <p className="mt-2 break-words">{b.isletme}</p>}
      {b.mesaj && (
        <p className="mt-1 text-sm break-words whitespace-pre-line text-zinc-400">
          {b.mesaj}
        </p>
      )}
      <a
        href={`tel:${b.telefon.replace(/[^\d+]/g, "")}`}
        className="mt-1 inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4"
      >
        {b.telefon}
      </a>
      {b.eposta && (
        <p className="mb-2 text-sm break-all text-zinc-400">{b.eposta}</p>
      )}
      <Form eylem={basvuruYaz} dugme={b.donuldu ? "Geri al" : "Arandı"} sade>
        <input type="hidden" name="id" value={b.id} />
        <input
          type="hidden"
          name="donuldu"
          value={b.donuldu ? "hayir" : "evet"}
        />
      </Form>
    </li>
  );
}

export default function Basvurular({
  bekleyen,
  aranan,
}: {
  bekleyen: Basvuru[];
  aranan: Basvuru[];
}) {
  return (
    <Kart
      baslik={
        bekleyen.length ? `Aranacak başvurular (${bekleyen.length})` : "Başvurular"
      }
      vurgulu={bekleyen.length > 0}
    >
      {bekleyen.length ? (
        <ul className="space-y-4">
          {bekleyen.map((b) => (
            <Basvuran key={b.id} b={b} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-400">Aranacak başvuru yok.</p>
      )}
      {aranan.length > 0 && (
        <details className="mt-4 border-t border-cizgi">
          <summary className="flex min-h-11 cursor-pointer items-center pt-2 text-sm font-medium text-zinc-300">
            Arananlar
          </summary>
          <ul className="space-y-4 pt-2">
            {aranan.map((b) => (
              <Basvuran key={b.id} b={b} />
            ))}
          </ul>
        </details>
      )}
    </Kart>
  );
}
