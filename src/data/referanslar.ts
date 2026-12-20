/**
 * Referans çalışmaların metni. `icerik.ts` ile aynı mantık: kod
 * bilmeden düzenlenebilsin diye bütün metin burada.
 *
 * İKİ KURAL:
 *
 * 1. Buraya yalnızca GERÇEKTEN yapılmış iş yazılır. Uydurma müşteri
 *    yorumu, sahte referans ya da doğrulanmamış istatistik yazılmaz.
 * 2. `sonuc` alanı, elde doğrulanmış bir rakam yoksa `null` kalır.
 *    "Randevular %40 arttı" gibi bir cümle, arkasında ölçüm olmadan
 *    yazılamaz — sayfadaki yol haritası zaten "referans ancak gerçek
 *    sonuçtan sonra yazılır" diyor.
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
  /** Kanalın tek cümlelik işlevi; şemada başlığın altına düşer. */
  alt: string;
  maddeler: string[];
};

export type Referans = {
  id: string;
  isletme: string;
  sektor: string;
  durum: "devam" | "tamamlandi";
  /** Sayfanın girişindeki iki üç cümle. */
  ozet: string;
  problemler: ReferansMadde[];
  hazirlik: ReferansMadde[];
  /** Şemada merkezin çevresine beş kanal çizilir; mobilde hepsi listelenir. */
  kanallar: ReferansKanal[];
  dongu: ReferansMadde[];
  siradaki: ReferansMadde[];
  /** Doğrulanmış sonuç rakamı yoksa null. Yukarıdaki 2. kurala bakın. */
  sonuc: string | null;
  /** Memnuniyet videosu çekilince doldurulur. */
  video: { baslik: string; url: string } | null;
};

export const REFERANSLAR: Referans[] = [
  {
    id: "yildiz-beauty-home",
    isletme: "Yıldız Beauty Home",
    sektor: "Güzellik merkezi",
    durum: "devam",
    ozet:
      "İşletmenin dijitalde görünürlüğü yoktu; haritalardaki konum yanlış olduğu için gelen müşteri bile başka bir adrese gidiyordu. Önce kayıtlar düzeltildi, sonra her kanalın vitrini tek tek kuruldu ve hepsi tek markaya bağlandı. Çalışma sürüyor.",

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

    hazirlik: [
      {
        baslik: "Sosyal medya hesapları detaylıca incelendi",
        alt: "Ne var, ne eksik, ne yanlış",
      },
      {
        baslik: "Görseller toplandı",
        alt: "Kullanılabilir arşiv ve yapılan işlerin fotoğrafları istendi",
      },
      {
        baslik: "Vitrin malzemesi hazırlandı",
        alt: "Afiş, fiyat listesi, hizmetlerin dökümü",
      },
    ],

    kanallar: [
      {
        id: "haritalar",
        ad: "Haritalar",
        alt: "Google · Apple · Yandex",
        maddeler: [
          "İşletme kayıtları düzeltildi",
          "Konum hatası giderildi",
          "Vitrin düzenlendi",
        ],
      },
      {
        id: "web-sitesi",
        ad: "Web sitesi",
        alt: "Randevunun toplandığı yer",
        maddeler: [
          "Randevu alma otomasyonu kuruldu",
          "Talep doğrudan işletmeye düşüyor",
          "Her kanal buraya yönleniyor",
        ],
      },
      {
        id: "instagram",
        ad: "Instagram",
        alt: "Vitrin ve günlük görünürlük",
        maddeler: [
          "Vitrin düzenlendi",
          "Görsel, afiş ve fiyat listesi yayınlandı",
          "Yapılan iş otomatik gönderiye çıkıyor",
        ],
      },
      {
        id: "telegram",
        ad: "Telegram",
        alt: "Bölgesel kitle",
        maddeler: [
          "Vitrin düzenlendi",
          "Bölgesel kanallarda görünürlük",
          "Yakın çevreden müşteri akışı",
        ],
      },
      {
        id: "ucretli-reklam",
        ad: "Ücretli reklam",
        alt: "Hızlı ve ölçeklenebilir kaynak",
        maddeler: [
          "Instagram için Meta reklamları başlatıldı",
          "Bölgesel Telegram kanallarında reklam verildi",
          "Bütçe tek markaya yönlendirildi",
        ],
      },
    ],

    dongu: [
      { baslik: "İşlem tamamlanır", alt: "Müşteri memnun ayrılır" },
      { baslik: "Yorum istenir", alt: "Otomatik ve zamanında" },
      { baslik: "Yorum vitrine düşer", alt: "Haritalar ve Instagram" },
      { baslik: "Yeni müşteri görür", alt: "Güven yorumdan gelir" },
      { baslik: "Tekrar randevu önerilir", alt: "Aynı müşteri geri gelir" },
    ],

    siradaki: [
      {
        baslik: "Çalışma alanı",
        alt: "Yıldız Beauty Home'a ayrı alan: görseller, mesajlar ve raporlar bir arada",
      },
      {
        baslik: "Reklam performansı",
        alt: "Harcama, randevu maliyeti ve getiri tek ekranda",
      },
      {
        baslik: "Ortak gelen kutusu",
        alt: "Instagram mesajları ve yorumlar tek yerde, cevap taslağı hazır",
      },
      {
        baslik: "Rakip reklamları",
        alt: "Bölgedeki güzellik merkezleri aylardır hangi reklamı yayınlıyor",
      },
      {
        baslik: "Rakip videoları",
        alt: "Sektörde tutan videoyu bul, markaya uyarla",
      },
    ],

    sonuc: null,
    video: null,
  },
];
