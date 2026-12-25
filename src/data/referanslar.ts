/**
 * Referans çalışmaların metni. `icerik.ts` ile aynı mantık: kod
 * bilmeden düzenlenebilsin diye bütün metin burada.
 *
 * İKİ KURAL:
 *
 * 1. Buraya yalnızca GERÇEKTEN yapılmış iş yazılır. Uydurma müşteri
 *    yorumu, sahte referans ya da doğrulanmamış istatistik yazılmaz.
 * 2. Buraya sonuç rakamı yazılmaz. "Randevular %40 arttı" gibi bir
 *    cümle, arkasında ölçüm olmadan kurulamaz. Rakamlar izin ve ölçüm
 *    süzgecinden geçip `vitrin.json` ile gelir (bkz. vitrin.ts).
 *
 * Yıldız Beauty Home kaydı 20 Aralık 2026'da, işletme sahibinin
 * adının ve çalışmanın yayınlanmasına verdiği onayla eklendi.
 */

export type ReferansMadde = {
  baslik: string;
  alt: string;
};

export type ReferansKanal = {
  id: string;
  ad: string;
  /** Kanalda ne yapıldığı, tek cümle. */
  alt: string;
};

export type Referans = {
  id: string;
  isletme: string;
  sektor: string;
  durum: "devam" | "tamamlandi";
  /** Şehir maketinin üstündeki tek cümle. */
  baslik: string;
  ozet: string;
  problemler: ReferansMadde[];
  kanallar: ReferansKanal[];
  dongu: ReferansMadde[];
  /** Memnuniyet videosu çekilince doldurulur. */
  video: { baslik: string; url: string } | null;
};

export const REFERANSLAR: Referans[] = [
  {
    id: "yildiz-beauty-home",
    isletme: "Yıldız Beauty Home",
    sektor: "Güzellik merkezi",
    durum: "devam",
    baslik: "Harita yanlış kapıyı gösteriyordu.",
    ozet:
      "Google’daki konumu düzelttik, beş kanalın vitrinini kurduk, hepsini tek markaya bağladık.",

    problemler: [
      {
        baslik: "Dijital görünürlük yoktu",
        alt: "Arayan bulamıyordu",
      },
      {
        baslik: "Müşteri sayısı azdı",
        alt: "Tek kaynak: ağızdan ağıza",
      },
      {
        baslik: "Müşteri bir kez geliyordu",
        alt: "Devamı gelmiyordu",
      },
      {
        baslik: "Google işletme kaydı yanlıştı",
        alt: "Bilgiler eksik ve hatalı",
      },
      {
        baslik: "Haritalarda konum yanlıştı",
        alt: "Müşteri başka adrese gidiyordu",
      },
    ],

    kanallar: [
      {
        id: "haritalar",
        ad: "Haritalar",
        alt: "Google’da konum düzeltildi",
      },
      {
        id: "web-sitesi",
        ad: "Web sitesi",
        alt: "Randevu sayfası kuruldu",
      },
      {
        id: "instagram",
        ad: "Instagram",
        alt: "Vitrin düzenlendi",
      },
      {
        id: "telegram",
        ad: "Telegram",
        alt: "Bölgesel kanallarda görünüyor",
      },
      {
        id: "ucretli-reklam",
        ad: "Ücretli reklam",
        alt: "Meta ve Telegram ilanı hazırlandı",
      },
    ],

    dongu: [
      { baslik: "İşlem tamamlanır", alt: "Müşteri memnun ayrılır" },
      { baslik: "Yorum istenir", alt: "Her müşteriden aynı şekilde" },
      { baslik: "Yorum vitrine düşer", alt: "Haritalar ve Instagram" },
      { baslik: "Yeni müşteri görür", alt: "Güven yorumdan gelir" },
      { baslik: "Tekrar randevu önerilir", alt: "Aynı müşteri geri gelir" },
    ],

    video: null,
  },
];
