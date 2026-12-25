"use client";

import { useState, type FormEvent } from "react";
import { WHATSAPP_NUMARASI } from "@/data/icerik";
import { BELIRTILER, KAYNAKLAR } from "@/data/site";

type Durum = "hazir" | "gonderiliyor" | "basarili" | "hata";

type Alanlar = {
  adSoyad: string;
  telefon: string;
  isletme: string;
  not: string;
};

const ALAN =
  "w-full min-h-13 rounded-2xl border border-transparent bg-gumus px-4 py-3 text-[17px] text-murekkep placeholder:text-[#76767b]";
const ETIKET = "mb-2 block text-[15px] font-medium";

function whatsappBaglantisi(a: Alanlar | null) {
  const satirlar = ["Merhaba, işletmem için ön görüşme ayarlamak istiyorum."];
  if (a) {
    satirlar.push("", `Ad soyad: ${a.adSoyad}`, `Telefon: ${a.telefon}`);
    if (a.isletme) satirlar.push(`İşletme: ${a.isletme}`);
    if (a.not) satirlar.push(a.not);
  }
  return `https://wa.me/${WHATSAPP_NUMARASI}?text=${encodeURIComponent(satirlar.join("\n"))}`;
}

/**
 * Ön görüşme formu. Sunucu ucu eski formla ortak (/api/gorusme):
 * belirti ve kaynak bilgisi ayrı sütun açmadan mesaj alanına yazılır.
 * Kayıt başarısız olursa yazılanlar WhatsApp mesajına hazır geçer.
 */
export default function OnGorusmeFormu() {
  const [durum, setDurum] = useState<Durum>("hazir");
  const [referans, setReferans] = useState("");
  const [hata, setHata] = useState("");
  const [kacan, setKacan] = useState<Alanlar | null>(null);

  async function gonder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const oku = (ad: string) => String(fd.get(ad) ?? "").trim();

    const satirlar = [
      oku("belirti") && `Belirti: ${oku("belirti")}`,
      oku("kaynak") && `Nereden buldu: ${oku("kaynak")}`,
    ].filter(Boolean);

    const alanlar: Alanlar = {
      adSoyad: oku("adSoyad"),
      telefon: oku("telefon"),
      isletme: oku("isletme"),
      not: satirlar.join("\n"),
    };

    setDurum("gonderiliyor");
    setHata("");
    try {
      const yanit = await fetch("/api/gorusme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...alanlar, kim: "isletme" }),
      });
      const json = await yanit.json();
      if (!yanit.ok || !json.ok) throw new Error(json.error);
      setReferans(json.referansKodu ?? "");
      setDurum("basarili");
    } catch (err) {
      setKacan(alanlar);
      setHata(
        (err instanceof Error && err.message) ||
          "Talep gönderilemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.",
      );
      setDurum("hata");
    }
  }

  if (durum === "basarili") {
    return (
      <div role="status" className="rounded-[28px] bg-kagit p-7 text-murekkep sm:p-9">
        <h3 className="baslik text-3xl">Talebiniz ulaştı</h3>
        <p className="mt-4 text-[17px] leading-relaxed">
          Erdem Yavuz sizi verdiğiniz numaradan arayacak.
          {referans && (
            <>
              {" "}
              Takip kodunuz: <strong>{referans}</strong>
            </>
          )}
        </p>
        <a
          href={whatsappBaglantisi(null)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gumus px-6 font-medium hover:bg-hat"
        >
          WhatsApp’tan yaz
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={gonder}
      className="rounded-[28px] bg-kagit p-6 text-murekkep sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="adSoyad" className={ETIKET}>
            Adınız soyadınız
          </label>
          <input
            id="adSoyad"
            name="adSoyad"
            required
            maxLength={120}
            autoComplete="name"
            className={ALAN}
          />
        </div>
        <div>
          <label htmlFor="telefon" className={ETIKET}>
            Telefonunuz
          </label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            inputMode="tel"
            required
            maxLength={30}
            autoComplete="tel"
            placeholder="05xx xxx xx xx"
            className={ALAN}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="isletme" className={ETIKET}>
            İşletmeniz ve bulunduğunuz ilçe
          </label>
          <input
            id="isletme"
            name="isletme"
            maxLength={160}
            autoComplete="organization"
            placeholder="Örneğin: Kombi servisi, Çankaya"
            className={ALAN}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="belirti" className={ETIKET}>
            En çok hangisi yoruyor?
          </label>
          <select
            id="belirti"
            name="belirti"
            defaultValue=""
            className={ALAN}
          >
            <option value="">Emin değilim</option>
            {BELIRTILER.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="kaynak" className={ETIKET}>
            Bizi nereden buldunuz?
          </label>
          <select id="kaynak" name="kaynak" defaultValue="" className={ALAN}>
            <option value="">Seçin</option>
            {KAYNAKLAR.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </div>
      </div>

      {durum === "hata" && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-hata bg-[#fdf1f0] p-4 text-[15px]"
        >
          <p className="font-semibold text-hata">{hata}</p>
          <a
            href={whatsappBaglantisi(kacan)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-semibold underline underline-offset-4"
          >
            Yazdıklarınızı WhatsApp’tan gönderin
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={durum === "gonderiliyor"}
          className="min-h-13 rounded-full bg-gece px-7 text-[17px] font-medium text-white transition-colors hover:bg-gece-acik disabled:opacity-60"
        >
          {durum === "gonderiliyor" ? "Gönderiliyor…" : "Görüşme iste"}
        </button>
        <a
          href={whatsappBaglantisi(null)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-13 items-center rounded-full bg-gumus px-7 text-[17px] font-medium transition-colors hover:bg-hat"
        >
          WhatsApp’tan yaz
        </a>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-soluk">
        Bilgilerinizi yalnızca size dönüş yapmak için kullanıyoruz.{" "}
        <a href="/kvkk" className="underline underline-offset-4">
          KVKK aydınlatma metni
        </a>
      </p>
    </form>
  );
}
