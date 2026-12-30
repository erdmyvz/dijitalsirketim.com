import type { ZihinHaritasi } from "@/components/Zihin";

/**
 * Müşterinin gördüğü sitenin bütün metni. Kod bilmeden düzenlenebilsin
 * diye tek dosyada; bileşenler buradan okur.
 *
 * Kurallar: garanti, uydurma yorum, kaynaksız istatistik ve fiyat
 * yazılmaz. Bir bölümde bir fikir, bir görsel; açıklama tek cümle.
 */

/** Açılıştaki yedi parça birleşirken geçen cümleler (0–1 arası konum). */
export const AKIS = [
  { metin: "Mesaj bir yerde. Randevu başka yerde.", bas: 0.17, son: 0.36 },
  { metin: "21 soruyla hepsini buluyoruz.", bas: 0.41, son: 0.6 },
  { metin: "Sırayla çözüyoruz.", bas: 0.65, son: 0.82 },
  { metin: "Hepsi tek noktada.", bas: 0.88, son: 1.2 },
];

/** Büyüyen Sistem'deki yedi teşhis alanı, aynı sırayla. */
export const ALANLAR = [
  { id: "musteri", ad: "Müşteri bulma", soru: "Sizi arayan bulabiliyor mu?" },
  { id: "satis", ad: "Satış", soru: "Soran kaç kişi alıyor?" },
  { id: "operasyon", ad: "Operasyon", soru: "İş zamanında bitiyor mu?" },
  { id: "urun", ad: "Hizmet geliştirme", soru: "Müşteri neyi beğeniyor?" },
  { id: "para", ad: "Para yönetimi", soru: "Hangi iş ne bırakıyor?" },
  { id: "karar", ad: "Karar alma", soru: "Kararı ne belirliyor?" },
  { id: "ekip", ad: "Ekip kurma", soru: "Siz yokken iş yürüyor mu?" },
] as const;

export const ADIMLAR = [
  {
    ad: "Dinliyoruz.",
    is: "Yarım saatlik ücretsiz görüşme. Gördüğümüz ilk sorunu size yazılı gönderiyoruz.",
  },
  {
    ad: "Buluyoruz.",
    is: "Yedi alanda 21 soru. Hiçbirini atlamadan, bugünkü sayılarınızla.",
  },
  {
    ad: "Çözüyoruz.",
    is: "Listenin başındaki işten başlıyoruz. Yayını ve harcamayı siz onaylıyorsunuz.",
  },
  {
    ad: "Ölçüyoruz.",
    is: "Aynı sayıya kontrol gününde yeniden bakıyoruz. Yaradı mı, yaramadı mı, yazıyoruz.",
  },
];

/**
 * Yol haritası sayfası: anlaşmadan sonra müşterinin yaşayacakları.
 * `biz` ve `siz` kimin ne yaptığını söyler; `hedef` sayıysa dalın
 * numarası, yazıysa `sonlar` içinden bir sondur.
 *
 * Panelde iç kullanım için ayrı bir harita var; oradaki görüşme
 * cümleleri buraya yazılmaz. Sözleşmede kesinleşmemiş süre verilmez.
 */
export const YOL: ZihinHaritasi = {
  kok: { ad: "Başlıyoruz", alt: "Teklif formu imzalandı" },
  dallar: [
    {
      ad: "Hazırlık",
      alt: "Hesaplar ve kayıtlar",
      durumlar: [
        {
          ad: "Erişimi açtınız",
          biz: "Hesaplarınıza yetkili kullanıcı olarak ekleniyoruz. Şifrenizi istemiyoruz.",
          siz: "İşletmenizden bir sorumlu kişi belirliyorsunuz.",
          git: [{ hedef: 2 }],
        },
        {
          ad: "Kaydınız yok",
          biz: "Neyi sayacağınızı yazıp veriyoruz. Başlangıç sayısı o haftadan çıkıyor.",
          siz: "Bir hafta boyunca gelen kişiyi sayıyorsunuz.",
          git: [{ hedef: 2 }],
        },
      ],
    },
    {
      ad: "Teşhis",
      alt: "21 soru",
      durumlar: [
        {
          ad: "Zayıf alan bulundu",
          biz: "Yedi alana da bakıp işleri önem sırasına koyuyoruz.",
          siz: "Soruları bugünkü sayılarınızla cevaplıyorsunuz.",
          git: [{ hedef: 3 }],
        },
        {
          ad: "Konu uzmanlık istiyor",
          not: "Vergi, hukuk ya da sağlık.",
          biz: "Sizi ilgili uzmana yönlendiriyor, kalan işlere devam ediyoruz.",
          git: [{ hedef: 3 }],
        },
      ],
    },
    {
      ad: "Karar",
      alt: "Son söz sizin",
      durumlar: [
        {
          ad: "Devam dediniz",
          biz: "İşleri, tarihleri ve başlangıç sayılarını sözleşmeye yazıyoruz.",
          siz: "Okuyup imzalıyorsunuz. Uygulama imzadan sonra başlıyor.",
          git: [{ hedef: 4 }],
        },
        {
          ad: "Düşünmek istediniz",
          biz: "Aklınıza takılanı cevaplıyoruz.",
          siz: "Yeniden konuşacağımız günü seçiyorsunuz.",
          git: [{ hedef: 3, not: "Seçtiğiniz gün" }],
        },
        {
          ad: "Şimdi değil dediniz",
          biz: "Teşhis sonucunu size bırakıyoruz.",
          git: [{ hedef: "teshis" }],
        },
      ],
    },
    {
      ad: "Uygulama",
      alt: "İşler sırayla",
      durumlar: [
        {
          ad: "Taslağı onayladınız",
          biz: "Yayına alıyor, kontrol gününü takvime yazıyoruz.",
          git: [{ hedef: 5 }],
        },
        {
          ad: "Düzeltme istediniz",
          biz: "Düzeltip yeniden onayınıza sunuyoruz. Düzeltme hakkınız sözleşmede yazılı.",
          siz: "Neyin değişeceğini söylüyorsunuz.",
          git: [{ hedef: 4, not: "Yeni taslakla" }],
        },
        {
          ad: "Harcama gerekti",
          biz: "Tutarı önce size yazıyoruz. Onayınız olmadan harcama yapmıyoruz.",
          siz: "Üst sınırı onaylıyor, ödemeyi kendi kartınızla yapıyorsunuz.",
          git: [{ hedef: 4, not: "Onayınızla" }],
        },
      ],
    },
    {
      ad: "Ölçüm",
      alt: "Kontrol günü",
      durumlar: [
        {
          ad: "İşe yaradı",
          biz: "Yapılanı yazılı düzene çevirip size teslim ediyoruz.",
          git: [
            { hedef: 6, not: "Uygulama dönemi bittiyse" },
            { hedef: 4, not: "Bitmediyse sıradaki iş" },
          ],
        },
        {
          ad: "İşe yaramadı",
          biz: "Rapora açıkça “yaramadı” yazıyoruz. Aynı sorunun sıradaki çözümüne geçiyoruz.",
          git: [{ hedef: 4, not: "Başka bir çözümle" }],
        },
      ],
    },
    {
      ad: "Devam",
      alt: "Seçim sizin",
      durumlar: [
        {
          ad: "Devam etmek istediniz",
          biz: "Sonucu her ay başlangıç sayınızla karşılaştırıyoruz. Raporda yaramayan işler de yer alıyor.",
          git: [{ hedef: "takip" }],
        },
        {
          ad: "İşi devraldınız",
          biz: "Kurulan düzeni yazılı olarak teslim ediyoruz.",
          git: [{ hedef: "sizde" }],
        },
        {
          ad: "Ayrılmak istediniz",
          biz: "Dosyalarınızı teslim ediyoruz.",
          siz: "Hesap erişimimizi kapatıyorsunuz. Aylık takipte 15 gün önce yazmanız yetiyor.",
          git: [{ hedef: "kapanis" }],
        },
      ],
    },
  ],
  sonlar: [
    { id: "takip", ad: "Aylık takip", alt: "Her ay rapor ve sıradaki işin planı." },
    { id: "sizde", ad: "Düzen sizde", alt: "Hesaplar zaten sizin adınıza." },
    { id: "teshis", ad: "Teşhis sizde kalıyor", alt: "Hazır olduğunuzda kaldığımız yerden konuşuruz." },
    { id: "kapanis", ad: "Temiz kapanış", alt: "Dosyalar sizde, erişimimiz kapalı." },
  ],
  isaretler: { ileri: "Bu dala geçiliyor", geri: "Bu dala dönülüyor", son: "Yolun sonu" },
};

export const SOZLER = [
  { ad: "Başlangıç sayısı sözleşmede", metin: "Neyi değiştireceğimiz baştan yazılı." },
  { ad: "Hesaplar sizin", metin: "Google, Instagram ve alan adı sizde kalır." },
  { ad: "Çıkış açık", metin: "Aylık takipten çıkmak için 15 gün önce yazın." },
  { ad: "Yaramayan da raporda", metin: "Sayı değişmediyse onu da yazarız." },
];

export const SORULAR: { soru: string; cevap: string }[] = [
  {
    soru: "Ücret ne kadar?",
    cevap:
      "Ön görüşme ücretsiz. Teşhisin ve uygulamanın ücretini, işinizin kapsamını gördükten sonra yazılı teklifle söylüyoruz. Teklifi imzalamadan ücret doğmaz.",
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
];

/** Formdaki "En çok hangisi yoruyor?" seçenekleri. */
export const BELIRTILER = [
  "Arayan bizi bulamıyor",
  "Reklam veriyorum, ne getirdiğini bilmiyorum",
  "Müşterim memnun ama dışarıdan görünmüyor",
  "Mesaj geliyor, randevuya dönmüyor",
  "Fiyat sorup gidiyorlar",
  "Teklif veriyorum, dönen olmuyor",
  "Müşteri bir kez geliyor, devamı yok",
  "Randevu alan gelmiyor",
  "Çok çalışıyoruz, para kalmıyor",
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
