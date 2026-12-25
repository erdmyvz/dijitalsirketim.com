import "server-only";
import { vitrinOku } from "@/lib/doktor/depo";
import type { Vitrin } from "@/lib/doktor/kurallar";
import yedek from "./vitrin.json";

/**
 * Referanslar sayfasının ve ana sayfadaki örnek işin durum ve rakamları.
 *
 * Kaynak, paneldeki "Referansları güncelle" düğmesinin yazdığı son
 * hâldir. Süzgeç `kurallar.ts` içindeki `vitrin()`: ad ve çalışma izni
 * olmayan işletme hiç girmez; rakam ise yalnızca rakam izni ve güçlü
 * kanıt varsa gelir. İşe yaramayan iş de aynı listede durur.
 *
 * Panelden hiç yayın yapılmadıysa ya da veritabanına ulaşılamıyorsa
 * `vitrin.json` kullanılır; o dosya elle düzenlenmez.
 */

export type VitrinFirma = Vitrin["firmalar"][number];
export type VitrinSonuc = VitrinFirma["sonuclar"][number];

export async function vitrinFirmasi(
  id: string,
): Promise<VitrinFirma | undefined> {
  const { firmalar } = (await vitrinOku()) ?? (yedek as Vitrin);
  return firmalar.find((f) => f.id === id);
}
