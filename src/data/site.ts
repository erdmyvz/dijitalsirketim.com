/**
 * Müşterinin gördüğü sitenin bütün metni. Kod bilmeden düzenlenebilsin
 * diye tek dosyada; bileşenler buradan okur.
 *
 * Kurallar: garanti, uydurma yorum, kaynaksız istatistik ve fiyat
 * yazılmaz. Yapılmayan bir iş yapılıyormuş gibi anlatılmaz.
 */

export type Belirti = {
  id: string;
  /** İşletme sahibinin ağzından. */
  metin: string;
  bakilan: string;
  soru: string;
  sayi: string;
  is: string;
};

export type BelirtiGrubu = { id: string; ad: string; belirtiler: Belirti[] };

/** Sıra ve eşleşme Büyüyen Sistem'deki `cozumler.json` ile uyumlu. */
export const BELIRTI_GRUPLARI: BelirtiGrubu[] = [
  {
    id: "az",
    ad: "Müşteri az",
    belirtiler: [
      {
        id: "bulunmuyor",
        metin: "Arayan bizi bulamıyor",
        bakilan: "Google, Yandex ve Apple haritalarındaki ad, adres, saat ve telefon",
        soru: "Haritadan yol tarifi alan biri sizin kapınıza mı geliyor?",
        sayi: "Haritadan gelen arama ve yol tarifi",
        is: "Harita kayıtlarını düzeltme",
      },
      {
        id: "reklam-belirsiz",
        metin: "Reklam veriyorum, ne getirdiğini bilmiyorum",
        bakilan: "Yeni müşterinin sizi nereden bulduğunun kaydı",
        soru: "Son on yeni müşterinizin kaçı reklamdan geldi?",
        sayi: "Bir yeni müşterinin maliyeti",
        is: "Müşteri nereden geldi kaydı",
      },
      {
        id: "yorum-yok",
        metin: "Müşterim memnun ama dışarıdan görünmüyor",
        bakilan: "Google yorumları ve yorumlara verilen cevaplar",
        soru: "İşi biten her müşteriden yorum istiyor musunuz?",
        sayi: "Google yorum sayısı",
        is: "Düzenli yorum isteme",
      },
    ],
  },
  {
    id: "almiyor",
    ad: "Soran çok, alan az",
    belirtiler: [
      {
        id: "mesaj-donmuyor",
        metin: "Mesaj geliyor, randevuya dönmüyor",
        bakilan: "Mesajın gelişi ile ilk cevap arasında geçen süre",
        soru: "Akşam dokuzda gelen mesaja ne zaman cevap yazılıyor?",
        sayi: "Mesaja ilk yanıt süresi",
        is: "Hızlı yanıt düzeni",
      },
      {
        id: "fiyat-sorup-gidiyor",
        metin: "Fiyat sorup gidiyorlar",
        bakilan: "Fiyat sorana verdiğiniz cevabın kendisi",
        soru: "Fiyatı soran kişiye kelimesi kelimesine ne yazıyorsunuz?",
        sayi: "Soran on kişiden kaçının randevu aldığı",
        is: "Tek cümlelik net teklif",
      },
      {
        id: "teklif-donmuyor",
        metin: "Teklif veriyorum, dönen olmuyor",
        bakilan: "Son üç ayda verdiğiniz tekliflerin listesi",
        soru: "Cevap vermeyenleri ikinci kez kim, ne zaman arıyor?",
        sayi: "Kazanılan teklif oranı",
        is: "Teklif takip düzeni",
      },
    ],
  },
  {
    id: "kazanc",
    ad: "İş var, kazanç az",
    belirtiler: [
      {
        id: "bir-kez",
        metin: "Müşteri bir kez geliyor, devamı yok",
        bakilan: "Son altı ayda ikinci kez gelen müşteriler",
        soru: "Müşteri kapıdan çıkmadan sonraki tarihi öneriyor musunuz?",
        sayi: "Tekrar gelen müşteri oranı",
        is: "Tekrar randevu önerisi",
      },
      {
        id: "randevuya-gelmiyor",
        metin: "Randevu alan gelmiyor",
        bakilan: "Son otuz randevunun kaçının boşa gittiği",
        soru: "Randevudan bir gün önce müşteriyi kim arıyor?",
        sayi: "Gelinmeyen randevu oranı",
        is: "Randevu hatırlatma",
      },
      {
        id: "para-kalmiyor",
        metin: "Çok çalışıyoruz, para kalmıyor",
        bakilan: "En çok sattığınız beş hizmetin malzemesi, süresi ve fiyatı",
        soru: "En çok sattığınız iş, saat başına ne bırakıyor?",
        sayi: "İş başına kalan para",
        is: "Hizmet kârlılık tablosu",
      },
    ],
  },
];

export const BELIRTILER: Belirti[] = BELIRTI_GRUPLARI.flatMap(
  (g) => g.belirtiler,
);

export const ADIMLAR = [
  {
    ad: "Ön görüşme",
    sure: "20–30 dakika, ücretsiz",
    is: "Telefonda ya da görüntülü konuşuyoruz. İşinizi ve en çok canınızı sıkan sorunu dinliyoruz.",
    eline: "Gördüğümüz ilk sorunun yazılı özeti",
  },
  {
    ad: "Teşhis",
    sure: "Yazılı teklifle başlar",
    is: "Yedi alanda 21 soru soruyoruz. Söylenen ile kayıtta duranı ayırıp başlangıç sayılarını birlikte alıyoruz.",
    eline: "Öncelik listesi ve 90 günlük plan",
  },
  {
    ad: "Uygulama",
    sure: "Listenin başındaki iş",
    is: "Hangi sayının değişmesini beklediğimizi işe başlamadan yazıyoruz. Yayını ve harcamayı siz onaylıyorsunuz.",
    eline: "Yapılan iş ve kontrol tarihi",
  },
  {
    ad: "Ölçüm",
    sure: "Önceden belli olan günde",
    is: "Aynı sayıyı aynı yerden yeniden alıp başlangıçla karşılaştırıyoruz.",
    eline: "Yaradı ya da yaramadı diyen kısa rapor",
  },
];

export const ISLER = [
  {
    ad: "Müşteri bulma",
    maddeler: [
      "Google, Yandex ve Apple harita kayıtları",
      "Yorum isteme ve cevaplama düzeni",
      "Instagram ve yerel kanal reklamı",
      "Aylık içerik takvimi",
      "Müşteri nereden geldi kaydı",
    ],
  },
  {
    ad: "Satış",
    maddeler: [
      "Mesajlara hızlı yanıt düzeni",
      "Randevu sayfası",
      "Fiyat sorana verilecek net teklif",
      "Teklif takibi",
    ],
  },
  {
    ad: "Kazanç ve düzen",
    maddeler: [
      "Randevu hatırlatma",
      "Tekrar randevu önerisi",
      "Hizmet kârlılık tablosu",
      "Haftalık yarım saatlik karar düzeni",
    ],
  },
];

export const SOZLER = [
  {
    ad: "Başlangıç sayısı sözleşmeye girer",
    metin:
      "Bugünkü değer, nereden alındığı ve ne zaman yeniden bakılacağı işe başlamadan yazılır.",
  },
  {
    ad: "Hesaplar sizin adınıza kalır",
    metin:
      "Google, Instagram, reklam hesabı ve alan adı işletmenizindir. Ayrıldığımızda erişimimizi kapatırsınız, iş sizde kalır.",
  },
  {
    ad: "Aylık takipten çıkış açık",
    metin:
      "Devam etmek istemezseniz 15 gün önce yazmanız yeter. Kalan aylar için ücret doğmaz.",
  },
  {
    ad: "Yaramayan işi de yazarız",
    metin:
      "Kontrol gününde sayı değişmediyse raporda bu yazar ve sıradaki işe geçmeden nedenine bakarız.",
  },
];

export const SORULAR: { soru: string; cevap: string }[] = [
  {
    soru: "Ücret ne kadar?",
    cevap:
      "Ön görüşme ücretsiz. Teşhisin ve uygulamanın ücretini, işinizin kapsamını gördükten sonra yazılı teklifle söylüyoruz. Teklifi imzalamadan ücret doğmaz.",
  },
  {
    soru: "İlk görüşme neden ücretsiz?",
    cevap:
      "Size faydamız olup olmayacağını ancak konuşunca anlıyoruz. Devam etmezseniz görüşmenin yazılı özeti yine sizde kalır.",
  },
  {
    soru: "Sonuç garantisi veriyor musunuz?",
    cevap:
      "Hayır. Satış; fiyatınıza, kapasitenize, mevsime ve rakibinize de bağlı. Yazılı olarak verdiğimiz şey başlangıç sayısı, yapılacak iş, teslim tarihi ve kontrol günüdür.",
  },
  {
    soru: "Hangi işletmelerle çalışıyorsunuz?",
    cevap:
      "Müşterisi randevuyla, mesajla ya da teklifle gelen yerel işletmelerle: güzellik merkezi, klinik, servis, montaj, kurs, danışmanlık gibi. İşletme sahibinin haftada bir saat ayırabilmesi gerekiyor.",
  },
  {
    soru: "Zaten bir ajansla çalışıyorum. Yine de olur mu?",
    cevap:
      "Olur. Teşhis, ajansın yaptığı işin hangi sayıyı değiştirdiğini de gösterir. Sonuç iyiyse ajansınızla devam edersiniz.",
  },
  {
    soru: "Yapay zekâ kullanıyor musunuz?",
    cevap:
      "Evet. Taslak metinde, kayıtların düzenlenmesinde ve hesaplarda kullanıyoruz. Yayına giden metni ve harcanan parayı her zaman bir insan onaylar. İşletmenizin adı ve sayıları başka bir işletmenin işinde geçmez.",
  },
  {
    soru: "Verdiğim bilgiler ne oluyor?",
    cevap:
      "Formdaki bilgileri yalnızca size dönüş yapmak için kullanıyoruz. Çalışmaya başlarsak gizlilik ve veri işleme şartları sözleşmenin eki olarak imzalanır.",
  },
];

/** Formdaki "Bizi nereden buldunuz?" seçenekleri. */
export const KAYNAKLAR = [
  "Google araması veya harita",
  "Instagram",
  "Telegram",
  "Tanıdık tavsiyesi",
  "Mali müşavir veya oda",
  "Diğer",
];
