/**
 * Panel şifresinin özetini üretir: npm run panel-sifre
 * Şifre ekrana yazılmaz, hiçbir yere kaydedilmez. Çıkan satır Vercel'e
 * (Production) ve gerekirse yerel .env.local'a girilir.
 */
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
const sor = (soru) =>
  new Promise((tamam) => {
    rl.question(soru, (cevap) => {
      process.stdout.write("\n");
      tamam(cevap);
    });
    // Yazılanı gizle; yalnızca soru görünür.
    rl._writeToOutput = () => {};
  });

const bir = await sor("Yeni panel şifresi (en az 14 karakter): ");
rl._writeToOutput = (m) => process.stdout.write(m);
const iki = await sor("Bir daha yaz: ");
rl.close();
if (bir !== iki) {
  console.error("İkisi aynı değil, yeniden dene.");
  process.exit(1);
}
if (bir.length < 14 || bir.length > 200) {
  console.error("Şifre 14 ile 200 karakter arasında olmalı.");
  process.exit(1);
}
const tuz = randomBytes(16);
console.log(`\nPANEL_SIFRE_OZETI=${tuz.toString("hex")}:${scryptSync(bir, tuz, 64).toString("hex")}`);
