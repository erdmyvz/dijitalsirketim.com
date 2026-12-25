import { redirect } from "next/navigation";
import Form from "@/components/panel/Form";
import { ALAN, Kart, Satir, Ust } from "@/components/panel/parcalar";
import { oturumVarMi, panelAcikMi } from "@/lib/doktor/oturum";
import { girisYap } from "../eylemler";

export default async function GirisSayfasi() {
  if (await oturumVarMi()) redirect("/panel");
  return (
    <div className="mx-auto max-w-sm space-y-5 pt-8">
      <Ust baslik="Giriş" />
      <Kart>
        {panelAcikMi() ? (
          <Form eylem={girisYap} dugme="Gir">
            <Satir etiket="Şifre">
              <input
                type="password"
                name="sifre"
                autoComplete="current-password"
                required
                className={ALAN}
              />
            </Satir>
          </Form>
        ) : (
          <p className="text-sm text-zinc-400">
            Panel henüz açılmadı: şifre ayarı girilmemiş.
          </p>
        )}
      </Kart>
    </div>
  );
}
