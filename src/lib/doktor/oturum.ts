import "server-only";
import {
  createHmac,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Tek kişilik panel oturumu. Üyelik yok: tek şifre, tek kullanıcı.
 *
 * Şifrenin kendisi hiçbir yerde durmaz; ortam değişkeninde yalnızca
 * özeti var (PANEL_SIFRE_OZETI, `npm run panel-sifre` üretir). Çerez bu
 * özetle imzalanır: şifre değişince açık bütün oturumlar kapanır.
 *
 * Çerez yalnızca /panel altında gönderilir; sitenin geri kalanı
 * çerezsiz kalır.
 */

const CEREZ = "sd_oturum";
const SURE_SN = 30 * 24 * 60 * 60;
const YOL = "/panel";
const ozetle = promisify(scrypt) as (
  sifre: string,
  tuz: Buffer,
  uzunluk: number,
) => Promise<Buffer>;

function ayar() {
  const ham = process.env.PANEL_SIFRE_OZETI?.trim() ?? "";
  const m = /^([0-9a-f]{32}):([0-9a-f]{128})$/.exec(ham);
  return m
    ? { ham, tuz: Buffer.from(m[1], "hex"), ozet: Buffer.from(m[2], "hex") }
    : null;
}

export const panelAcikMi = () => ayar() !== null;

const imzala = (govde: string, anahtar: string) =>
  createHmac("sha256", anahtar).update(govde).digest();

export async function sifreDogruMu(sifre: string): Promise<boolean> {
  const a = ayar();
  if (!a || !sifre || sifre.length > 200) return false;
  return timingSafeEqual(await ozetle(sifre, a.tuz, a.ozet.length), a.ozet);
}

export async function oturumAc() {
  const a = ayar();
  if (!a) return;
  const bitis = Date.now() + SURE_SN * 1000;
  const govde = `${bitis}.${randomBytes(16).toString("hex")}`;
  (await cookies()).set(
    CEREZ,
    `${govde}.${imzala(govde, a.ham).toString("hex")}`,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: YOL,
      maxAge: SURE_SN,
    },
  );
}

export async function oturumKapat() {
  (await cookies()).delete({ name: CEREZ, path: YOL });
}

export async function oturumVarMi(): Promise<boolean> {
  const a = ayar();
  const m = /^((\d+)\.[0-9a-f]{32})\.([0-9a-f]{64})$/.exec(
    (await cookies()).get(CEREZ)?.value ?? "",
  );
  if (!a || !m) return false;
  return (
    timingSafeEqual(imzala(m[1], a.ham), Buffer.from(m[3], "hex")) &&
    Number(m[2]) > Date.now()
  );
}

/**
 * Her panel sayfası ve HER eylem ilk satırda bunu çağırır. Düzen
 * dosyasındaki denetim yetmez: eylemler doğrudan çağrılabilir.
 */
export async function oturumZorunlu() {
  if (!(await oturumVarMi())) redirect("/panel/giris");
}
