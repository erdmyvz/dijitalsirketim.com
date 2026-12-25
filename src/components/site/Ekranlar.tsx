import type { ReactNode } from "react";
import { Isaret } from "./Marka";

/**
 * Dört adımın telefon ekranları. Gerçek bir müşteriye ait değil;
 * alt bilgide "temsilidir" notu var. Hepsi süs: ekran okuyucu atlar.
 */
function Tik({ dolu = true }: { dolu?: boolean }) {
  return dolu ? (
    <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-gece">
      <svg viewBox="0 0 14 14" className="h-3.5 w-3.5">
        <path
          d="M2.5 7.5l3 3 6-6.6"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  ) : (
    <span className="h-6 w-6 flex-none rounded-full border-[2.5px] border-hat" />
  );
}

function Arama() {
  return (
    <div className="flex h-full flex-col items-center bg-gradient-to-b from-gece-acik to-gece-koyu px-6 pb-10 pt-24 text-white">
      <span className="grid h-24 w-24 place-items-center rounded-full bg-white/12">
        <Isaret className="h-12 w-auto" />
      </span>
      <p className="mt-6 text-[25px] font-semibold tracking-[-0.02em]">
        Erdem Yavuz
      </p>
      <p className="mt-1 text-[15px] text-ay">Ön görüşme · 18:24</p>
      <div className="mt-10 flex h-16 items-center gap-1.5">
        {[16, 30, 52, 38, 62, 44, 24, 48, 34, 18, 28, 12].map((h, i) => (
          <span
            key={i}
            className="dalga w-1.5 rounded-full bg-white/85"
            style={{ height: h, animationDelay: `${i * 90}ms` }}
          />
        ))}
      </div>
      <span className="mt-auto grid h-16 w-16 place-items-center rounded-full bg-white">
        <span className="h-2 w-8 rounded-full bg-gece" />
      </span>
    </div>
  );
}

function Sorular() {
  return (
    <div className="flex h-full flex-col bg-gumus px-5 pt-16">
      <p className="text-[14px] text-soluk">Soru 5 / 21</p>
      <div className="mt-3 grid grid-cols-21 gap-[3px]">
        {Array.from({ length: 21 }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full ${i < 5 ? "bg-gece" : "bg-hat"}`}
          />
        ))}
      </div>
      <p className="mt-8 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em]">
        Akşam dokuzda gelen mesaja kim cevap veriyor?
      </p>
      <div className="mt-6 grid gap-2.5 text-[16px] font-medium">
        {["Ben, boş kalınca", "Bir çalışan", "Sabah bakıyoruz"].map((c, i) => (
          <span
            key={c}
            className={`flex items-center justify-between rounded-2xl px-4 py-4 ${
              i === 2 ? "bg-gece text-white" : "bg-kagit"
            }`}
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function Isler() {
  return (
    <div className="flex h-full flex-col bg-gumus px-5 pt-16">
      <p className="text-[27px] font-bold tracking-[-0.025em]">Bu hafta</p>
      <div className="mt-4 rounded-3xl bg-kagit px-4">
        {[
          ["Harita kaydı", true],
          ["Yorum isteme düzeni", true],
          ["Akşam mesaj yanıtı", false],
        ].map(([ad, dolu]) => (
          <p
            key={String(ad)}
            className="flex items-center gap-3 border-b border-gumus py-4 text-[16px] font-medium last:border-0"
          >
            <Tik dolu={Boolean(dolu)} />
            {ad}
          </p>
        ))}
      </div>
      <div className="mt-3 rounded-3xl bg-gece p-5 text-white">
        <p className="text-[14px] text-ay">Onayınızı bekliyor</p>
        <p className="mt-1.5 text-[18px] font-semibold leading-snug tracking-[-0.015em]">
          Hazır yanıt mesajı yayına girsin mi?
        </p>
        <p className="mt-5 rounded-full bg-white py-2.5 text-center text-[15px] font-semibold text-gece">
          Onayla
        </p>
      </div>
    </div>
  );
}

function Sonuc() {
  return (
    <div className="flex h-full flex-col bg-gumus px-5 pt-16">
      <p className="text-[14px] text-soluk">Örnek · Kontrol günü</p>
      <p className="text-[27px] font-bold tracking-[-0.025em]">İlk yanıt süresi</p>
      <div className="mt-4 flex h-[250px] items-end gap-4 rounded-3xl bg-kagit p-5">
        <span className="flex h-full flex-1 flex-col justify-end gap-2 text-center">
          <b className="text-[17px]">140 dk</b>
          <span className="h-[158px] rounded-2xl bg-hat" />
          <span className="text-[14px] text-soluk">Önce</span>
        </span>
        <span className="flex h-full flex-1 flex-col justify-end gap-2 text-center">
          <b className="text-[17px]">15 dk</b>
          <span className="h-[18px] rounded-md bg-gece" />
          <span className="text-[14px] text-soluk">Bugün</span>
        </span>
      </div>
      <p className="mt-3 flex items-center gap-3 rounded-3xl bg-kagit p-4 text-[17px] font-semibold">
        <Tik />
        Yaradı
      </p>
    </div>
  );
}

const EKRANLAR = [Arama, Sorular, Isler, Sonuc];

export function Ekran({ sira }: { sira: number }) {
  const E = EKRANLAR[sira];
  return <E />;
}

export function Telefon({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-[300px] flex-none select-none rounded-[50px] bg-gradient-to-br from-[#33466d] via-gece to-gece-koyu p-[10px] shadow-[0_40px_80px_-30px_rgb(12_25_48/0.55)]"
    >
      <div className="relative h-[610px] overflow-hidden rounded-[41px] bg-gumus">
        {children}
        <span className="absolute left-1/2 top-4 h-3 w-3 -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
