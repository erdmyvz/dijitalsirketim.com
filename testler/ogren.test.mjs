// Buradaki firma ve konular uydurmadır. Gerçek bilgi deposu bu depoda durmaz.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as k from "../src/lib/doktor/kurallar.ts";
import * as o from "../src/lib/doktor/ogren.ts";
import { depoHatasi } from "../src/lib/doktor/denetim.ts";

const guven = [1, 2, 3].map((no) => ({ no, id: `b${no}`, ad: `Basamak ${no}`, ikon: "x", his: "", amac: "Amaç", soyle: [], sorma: [], gecis: "", akilda: `akıl ${no}`, soru: "?" }));
const bilgi = {
  gostergeler: [{ id: "yorum", ad: "Yorum", birim: "adet", yon: "artmali", formul: "", tazelik_gun: 30 }],
  cozumler: [{ id: "cevap", ad: "Cevap", fonksiyon: "satis", onardigi: [], uygun_degil: "-", adimlar: ["a"], gosterge: "yorum", ajan: "sirket-doktoru", belirti: "b" }],
  evreler: [
    { no: 1, ad: "Bir", anlam: "", olcut: [{ tur: "olcum_sayisi", adet: 1, is: "Dışarıdan bak" }, { tur: "alan", alan: "nakit_riski", basamak: 3, is: "Rahat mı?" }] },
    { no: 2, ad: "İki", anlam: "", olcut: [] },
  ],
  teshis: [{ id: "satis", ad: "Satış", sorular: [] }],
  guven,
  ogren: {
    dallar: ["bag-kur", "anla", "coz", "olc", "buyut"].map((id) => ({ id, ad: id, ikon: "x", ozet: "" })),
    anla: [{ id: "yedi-alan", ad: "Yedi", ikon: "x", ozet: "" }, { id: "kok-neden", ad: "Kök", ikon: "x", ozet: "", konular: [{ id: "netlik", ad: "Netlik", ozet: "", ornek: "" }] }],
    olc: [{ id: "g", ad: "Grup", ikon: "x", ozet: "", gostergeler: ["yorum", "silinmis"] }],
    konular: { "cozum:cevap": { ikon: "zap", akilda: "Hızlı", soru: "?" } },
  },
};
const son = { ad: "Oldu", yap: "Geç" };
const surec = { baslik: "B", alt: "", duraklar: [{ id: "bul", ad: "Bul", ikon: "x", amac: "", hamleler: [{ ad: "Seç", ikon: "x", yap: "", atlarsan: "" }], soz: "", cevaplar: { evet: son, belki: son, hayir: son } }] };
const durum = { ad: "Geldi", yap: ["Bak"], git: [{ hedef: 1 }, { hedef: "bitti" }, { hedef: "don" }], dayanak: "sistem" };
const harita = (git = durum.git) => ({ ...surec, harita: { baslik: "B", alt: "", kok: { ad: "K", alt: "" }, dallar: [{ ad: "D", alt: "", durumlar: [{ ...durum, git }] }], sonlar: [{ id: "bitti", ad: "Bitti", alt: "" }], ozet: { yol: { baslik: "", alt: "", maddeler: [], son: "bitti" }, geri: { baslik: "", alt: "", maddeler: [] }, son: { baslik: "", alt: "" } }, not: "" } });
const veri = (ek = {}) => {
  const v = { bugun: "2027-01-31", bilgi, firmalar: [], isler: {}, olcumler: {}, dersler: [] };
  v.firmalar.push({ ...k.firmaAc(v, { id: "a", ad: "A", sektor: "x" }), ...ek });
  return v;
};
const olc = (v) => (v.olcumler.a = [{ tarih: "2027-01-30", gosterge: "yorum", deger: 1, guven: "olcum", kaynak: "ekran", not: "" }]);

test("yeni firmada para sorusu değil, bağ adımı gösterilir", () => {
  const v = veri();
  assert.equal(k.siradaki(v, "a").metin, "Dışarıdan bak");
  olc(v);
  assert.deepEqual(k.evreBul(v, "a").sonra, ["Rahat mı?"]);
  assert.equal(k.siradaki(v, "a").tur, "bag");
  v.firmalar[0] = k.guvenYaz(v, "a", 3, "");
  assert.deepEqual(k.siradaki(v, "a"), { tur: "eksik", metin: "Rahat mı?" });
});

test("basamak seçilmemişse ve kendi firmamızda hiçbir soru kilitlenmez", () => {
  for (const ek of [{ guven: undefined }, { kendi: true }]) {
    const v = veri(ek);
    olc(v);
    assert.equal(k.siradaki(v, "a").metin, "Rahat mı?");
  }
});

test("olmayan basamak yazılmaz", () => {
  for (const no of [0, 4, NaN]) assert.throws(() => k.guvenYaz(veri(), "a", no, ""), k.KuralHatasi);
});

test("harita depodan kurulur; silinen gösterge haritayı bozmaz", () => {
  const kok = o.agac(bilgi);
  assert.equal(o.uclar(kok).length, 3 + 2 + 1 + 1 + 2);
  assert.equal(o.adres(kok, "cozum:cevap"), "/panel/ogren/coz/satis/cevap");
  assert.equal(o.izle(kok, ["coz", "satis", "cevap"]).at(-1).konu, "cozum:cevap");
  assert.equal(o.izle(kok, ["coz", "yok"]), null);
  assert.deepEqual(o.agac({ ...bilgi, ogren: undefined }).alt, []);
});

test("bilinen konu aralık açılarak, bilinmeyen ertesi gün yeniden sorulur", () => {
  const kok = o.agac(bilgi);
  const sor = (og, bugun) => o.bugunSorulacak({ ...veri(), bugun }, kok, og).map((u) => u.konu);
  let og = o.hatirla({}, "guven:b1", true, "2027-01-01");
  assert.ok(!sor(og, "2027-01-01").includes("guven:b1"));
  assert.equal(sor(og, "2027-01-02")[0], "guven:b1");
  og = o.hatirla(og, "guven:b1", true, "2027-01-02");
  assert.ok(!sor(og, "2027-01-04").includes("guven:b1"));
  assert.equal(sor(og, "2027-01-05")[0], "guven:b1");
  og = o.hatirla(og, "guven:b1", false, "2027-01-05");
  assert.equal(o.biliniyor(og, "guven:b1"), false);
  assert.equal(sor(og, "2027-01-06")[0], "guven:b1");
});

test("bozuk bilgi dosyası kabul edilmez, sağlamı edilir", () => {
  const v = veri();
  const saglam = { ...bilgi, surec, kartlar: [{ id: "k-1", konu: "x", baslik: "B", ozet: "", nasil: [], guc: "orta", neden: "", kaynaklar: [{ ad: "K", url: "https://ornek.test" }], istek: null, tarih: "2027-01-31" }], taslaklar: [], gunluk: [] };
  assert.equal(depoHatasi(saglam, v), null);
  assert.equal(depoHatasi({ surec: harita() }, v), null);
  const k1 = saglam.kartlar[0];
  for (const bozuk of [
    null, [], {},
    { firmalar: [] }, { baglanti: {} }, { constructor: {} },
    { guven: {} }, { guven: [] }, { evreler: [] }, { teshis: [{ id: "satis", ad: "Satış" }] },
    { ogren: {} }, { ogren: { ...bilgi.ogren, konular: { a: null } } },
    { kartlar: [{ ...k1, tarih: "dün" }] }, { kartlar: [{ ...k1, kaynaklar: undefined }] },
    { kartlar: [{ ...k1, kaynaklar: [{ ad: "K", url: "javascript:alert(1)" }] }] },
    { gunluk: [{ tarih: "2027-01-31" }] },
    { surec: { ...surec, duraklar: [] } }, { surec: { ...surec, duraklar: [{ ...surec.duraklar[0], cevaplar: { evet: son } }] } },
    { surec: harita([]) }, { surec: harita([{ hedef: 2 }]) }, { surec: harita([{ hedef: "yok" }]) },
  ]) assert.equal(typeof depoHatasi(bozuk, v), "string", JSON.stringify(bozuk));
  assert.equal(depoHatasi({ kartlar: [{ ...k1, nasil: [1] }] }, v), "Bozuk kayıt: kartlar.0.nasil.0");
});
