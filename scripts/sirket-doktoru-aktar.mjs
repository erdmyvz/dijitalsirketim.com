/**
 * SSD'deki `Şirket Doktoru/Sistem` kayıtlarını panele taşınacak biçime
 * çevirir. Kaynağı yalnızca okur, veritabanına bağlanmaz.
 *
 *   node scripts/sirket-doktoru-aktar.mjs <Sistem klasörü> <çıktı.sql>
 *   node scripts/sirket-doktoru-aktar.mjs <Sistem klasörü> <çıktı.json>
 *
 * .sql: Supabase SQL Editor'a yapıştırılır; tablolar doluysa durur.
 * .json: yerel deneme dosyası (PANEL_YEREL_DOSYA).
 *
 * Çıktıda müşteri kaydı vardır ve bu depo herkese açıktır: dosya depo
 * klasörünün içine yazılmaz.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [kaynak, cikti] = process.argv.slice(2);
if (!kaynak || !/\.(sql|json)$/.test(cikti ?? "")) {
  console.error("Kullanım: node scripts/sirket-doktoru-aktar.mjs <Sistem klasörü> <çıktı.sql|.json>");
  process.exit(2);
}
const depo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
if (!relative(depo, resolve(cikti)).startsWith("..")) {
  console.error("Çıktı bu deponun dışına yazılmalı: depo herkese açık, dosyada müşteri kaydı var.");
  process.exit(2);
}

const oku = (...yol) => JSON.parse(readFileSync(join(kaynak, ...yol), "utf-8"));

/** Tırnaklı alanları da çözen küçük CSV okuyucu. */
function csv(metin) {
  const satirlar = [[""]];
  let tirnak = false;
  for (let i = 0; i < metin.length; i++) {
    const h = metin[i];
    const satir = satirlar.at(-1);
    if (tirnak) {
      if (h !== '"') satir[satir.length - 1] += h;
      else if (metin[i + 1] === '"') satir[satir.length - 1] += metin[++i];
      else tirnak = false;
    } else if (h === '"') tirnak = true;
    else if (h === ",") satir.push("");
    else if (h === "\n") satirlar.push([""]);
    else if (h !== "\r") satir[satir.length - 1] += h;
  }
  const [baslik, ...veri] = satirlar.filter((s) => s.length > 1 || s[0]);
  return veri.map((s) => Object.fromEntries(baslik.map((b, i) => [b, s[i] ?? ""])));
}

const kimlikler = readdirSync(join(kaynak, "firmalar"))
  .filter((d) => !/^[._]/.test(d) && existsSync(join(kaynak, "firmalar", d, "firma.json")))
  .sort();

const veri = {
  bilgi: Object.fromEntries(
    ["gostergeler", "cozumler", "evreler", "teshis"].map((ad) => [ad, oku("bilgi", `${ad}.json`)]),
  ),
  firmalar: kimlikler.map((k) => oku("firmalar", k, "firma.json")),
  isler: Object.fromEntries(kimlikler.map((k) => [k, oku("firmalar", k, "isler.json")])),
  olcumler: Object.fromEntries(
    kimlikler.map((k) => [
      k,
      csv(readFileSync(join(kaynak, "firmalar", k, "olcumler.csv"), "utf-8")).map((o) => ({
        ...o,
        deger: Number(o.deger),
      })),
    ]),
  ),
  dersler: oku("bilgi", "dersler.json"),
  vitrin: null,
};

const metin = (x) => `'${String(x).replaceAll("'", "''")}'`;
const json = (x) => `${metin(JSON.stringify(x))}::jsonb`;
const ekle = (tablo, sutunlar, satirlar) =>
  satirlar.length
    ? `insert into public.${tablo} (${sutunlar}) values\n${satirlar.map((s) => `  (${s.join(", ")})`).join(",\n")};\n`
    : "";

if (cikti.endsWith(".json")) {
  writeFileSync(cikti, JSON.stringify(veri, null, 2) + "\n");
} else {
  writeFileSync(
    cikti,
    [
      "-- Şirket Doktoru kayıtları. MÜŞTERİ VERİSİ İÇERİR, paylaşılmaz.",
      "begin;",
      "do $$ begin",
      "  if exists (select 1 from public.sd_firmalar) then",
      "    raise exception 'sd_firmalar dolu: kayıtlar daha önce taşınmış';",
      "  end if;",
      "end $$;",
      ekle("sd_bilgi", "ad, veri", Object.entries(veri.bilgi).map(([ad, x]) => [metin(ad), json(x)])),
      ekle("sd_firmalar", "id, veri", veri.firmalar.map((f) => [metin(f.id), json(f)])),
      ekle("sd_isler", "firma, id, veri", kimlikler.flatMap((k) => veri.isler[k].map((i) => [metin(k), metin(i.id), json(i)]))),
      ekle(
        "sd_olcumler",
        "firma, tarih, gosterge, deger, guven, kaynak, aciklama",
        kimlikler.flatMap((k) =>
          veri.olcumler[k].map((o) => [metin(k), metin(o.tarih), metin(o.gosterge), o.deger, metin(o.guven), metin(o.kaynak), metin(o.not)]),
        ),
      ),
      ekle("sd_dersler", "id, veri", veri.dersler.map((d) => [metin(d.id), json(d)])),
      "commit;",
      "",
    ].join("\n"),
  );
}
const say = (x) => Object.values(x).reduce((t, l) => t + l.length, 0);
console.log(
  `${cikti}: ${kimlikler.length} firma, ${say(veri.isler)} iş, ${say(veri.olcumler)} ölçüm, ${veri.dersler.length} ders`,
);
