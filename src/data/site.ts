/**
 * Müşterinin gördüğü sitenin bütün metni. Kod bilmeden düzenlenebilsin
 * diye tek dosyada; bileşenler buradan okur.
 *
 * Kurallar: garanti, uydurma yorum, kaynaksız istatistik ve fiyat
 * yazılmaz. Bir bölümde bir fikir, bir görsel; açıklama tek cümle.
 */

/** Açılıştaki 21 küre sıraya girerken geçen cümleler (0–1 arası konum). */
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
