"use client";

import { useState, type FormEvent } from "react";
import { WHATSAPP_NUMARASI } from "@/data/icerik";
import { BELIRTILER, KAYNAKLAR } from "@/data/site";
import { useBelirti } from "./BelirtiSaglayici";

type Durum = "hazir" | "gonderiliyor" | "basarili" | "hata";

type Alanlar = {
  adSoyad: string;
  telefon: string;
  isletme: string;
  not: string;
};

const ALAN =
  "w-full min-h-12 rounded-lg border border-hat bg-kagit px-4 py-3 text-[16px] text-murekkep placeholder:text-[#6b827b] focus:border-cam";
const ETIKET = "mb-1.5 block text-[15px] font-semibold";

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
  const { belirtiId, secildi, biliyor, sec } = useBelirti();
  const [durum, setDurum] = useState<Durum>("hazir");
  const [referans, setReferans] = useState("");
  const [hata, setHata] = useState("");
  const [kacan, setKacan] = useState<Alanlar | null>(null);

  async function gonder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const oku = (ad: string) => String(fd.get(ad) ?? "").trim();

    const secili = BELIRTILER.find((b) => b.id === oku("belirti"));
    const satirlar = [
      secili && `Belirti: ${secili.metin}`,
      secili &&
        biliyor &&
        `${secili.sayi}: ${biliyor === "evet" ? "biliyor" : "bilmiyor"}`,
      oku("kaynak") && `Nereden buldu: ${oku("kaynak")}`,
      oku("not") && `Not: ${oku("not")}`,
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
      <div role="status" className="rounded-xl bg-kagit p-7 text-murekkep sm:p-9">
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
          className="mt-6 inline-flex min-h-12 items-center rounded-lg border border-cam px-5 font-semibold text-cam hover:bg-sis"
        >
          WhatsApp’tan yaz
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={gonder}
      className="rounded-xl bg-kagit p-5 text-murekkep sm:p-8"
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
            value={secildi ? belirtiId : ""}
            onChange={(e) => sec(e.target.value)}
            className={ALAN}
          >
            <option value="">Emin değilim</option>
            {BELIRTILER.map((b) => (
              <option key={b.id} value={b.id}>
                {b.metin}
              </option>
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
        <div className="sm:col-span-2">
          <label htmlFor="not" className={ETIKET}>
            Eklemek istediğiniz <span className="font-normal text-soluk">(isteğe bağlı)</span>
          </label>
          <textarea
            id="not"
            name="not"
            rows={3}
            maxLength={700}
            className={`${ALAN} resize-y`}
          />
        </div>
      </div>

      {durum === "hata" && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-isaret bg-[#fdf1ee] p-4 text-[15px]"
        >
          <p className="font-semibold text-isaret">{hata}</p>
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
          className="min-h-12 rounded-lg bg-cam px-6 text-[16px] font-semibold text-white transition-colors hover:bg-cam-koyu disabled:opacity-60"
        >
          {durum === "gonderiliyor" ? "Gönderiliyor…" : "Ücretsiz görüşme iste"}
        </button>
        <a
          href={whatsappBaglantisi(null)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center rounded-lg border border-hat px-5 text-[16px] font-semibold hover:border-cam"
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
