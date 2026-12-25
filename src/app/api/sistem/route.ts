import { createHash, timingSafeEqual } from "node:crypto";
import { depoHatasi } from "@/lib/doktor/denetim";
import { baglantiOku, bilgiKaydet, veriOku } from "@/lib/doktor/depo";

/**
 * Her gün çalışan düzenin dar kapısı. Bağlı bilgisayar firma kayıtlarını
 * okur, yalnızca bilgi deposunu yazar. Formdan gelen başvurular bu
 * kapıdan görünmez; firma, iş ve ölçüm buradan değiştirilemez.
 *
 * Tanıma: istekteki anahtarın özeti, panelde onaylanan özetle aynı
 * olmalı (/panel/bagla). Anahtarın kendisi sitede tutulmaz.
 */

const EN_COK = 2_000_000;

const yanit = (veri: unknown, status = 200) =>
  Response.json(veri, { status, headers: { "Cache-Control": "no-store" } });

async function tanidik(istek: Request): Promise<boolean> {
  const anahtar = istek.headers
    .get("authorization")
    ?.match(/^Bearer (\S{20,200})$/)?.[1];
  if (!anahtar) return false;
  const kayitli = Buffer.from((await baglantiOku())?.ozet ?? "", "hex");
  const gelen = createHash("sha256").update(anahtar).digest();
  return kayitli.length === gelen.length && timingSafeEqual(kayitli, gelen);
}

export async function GET(istek: Request) {
  if (!(await tanidik(istek))) return yanit({ hata: "Tanınmıyor." }, 401);
  const v = await veriOku();
  const { kararlar = {}, ogrenme = {}, istekler = [] } = v.bilgi;
  return yanit({
    firmalar: v.firmalar,
    isler: v.isler,
    olcumler: v.olcumler,
    dersler: v.dersler,
    bilgi: { kararlar, ogrenme, istekler },
  });
}

export async function POST(istek: Request) {
  if (!(await tanidik(istek))) return yanit({ hata: "Tanınmıyor." }, 401);
  const metin = await istek.text();
  if (metin.length > EN_COK) return yanit({ hata: "Çok büyük." }, 413);
  let gelen: unknown;
  try {
    gelen = JSON.parse(metin);
  } catch {
    return yanit({ hata: "Okunamadı." }, 400);
  }
  const hata = depoHatasi(gelen, await veriOku());
  if (hata) return yanit({ hata }, 400);
  const satirlar = gelen as Record<string, unknown>;
  await bilgiKaydet(satirlar);
  return yanit({ yazilan: Object.keys(satirlar) });
}
