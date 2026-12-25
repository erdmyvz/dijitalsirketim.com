// Çalıştır: npm test
// Buradaki firma, çözüm ve göstergeler uydurmadır. Gerçek kayıtlar bu
// depoda durmaz.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as k from "../src/lib/doktor/kurallar.ts";

const FONK = ["musteri_bulma", "satis", "sunum", "operasyon", "ekip", "sadakat", "para_yonetimi"];
const g = (id, yon = "artmali", tazelik_gun = 30) => ({ id, ad: `Ad ${id}`, birim: "adet", yon, formul: "", tazelik_gun });
const c = (id, gosterge, fonksiyon = "musteri_bulma") => ({
  id, ad: `Çözüm ${id}`, fonksiyon, onardigi: [`${fonksiyon}.surec`], uygun_degil: "-", adimlar: ["a"], gosterge, ajan: "sirket-doktoru",
});
const BILGI = {
  gostergeler: [g("yorum"), g("musteri", "artmali", 7), g("donus_dk", "azalmali"), g("maliyet", "azalmali"), g("harcama", "bilgi")],
  cozumler: [c("yorum-topla", "yorum"), c("ilan", "maliyet"), c("reklam", "musteri"), c("hizli-yanit", "donus_dk", "satis"), c("nakit", "musteri", "para_yonetimi")],
  evreler: [
    { no: 1, ad: "Bir", anlam: "", olcut: [{ tur: "alan", alan: "nakit_riski", is: "Nakde bak" }, { tur: "teshis", is: "Teşhis yap" }, { tur: "olcum_sayisi", adet: 3, is: "3 ölçüm" }] },
    { no: 2, ad: "İki", anlam: "", olcut: [{ tur: "seri", gosterge: "musteri", adet: 3, is: "3 hafta yaz" }] },
    { no: 3, ad: "Üç", anlam: "", olcut: [] },
  ],
  teshis: FONK.map((id) => ({ id, ad: id, sorular: ["surec", "sistem", "yapi"].map((s) => ({ id: `${id}.${s}`, katman: s, metin: "?" })) })),
};

/** Kuralları kayda uygulayan küçük defter; panelin veritabanı yerine. */
function defter() {
  const v = { bugun: "2027-01-31", bilgi: BILGI, firmalar: [], isler: {}, olcumler: {}, dersler: [] };
  const d = {
    v,
    firma(id = "a", ek = {}) {
      v.firmalar.push({ ...k.firmaAc(v, { id, ad: `Firma ${id.toUpperCase()}`, sektor: "ornek" }), ...ek });
      return id;
    },
    olc(f, gosterge, deger, guven = "olcum", tarih = v.bugun, kaynak = "ekran") {
      (v.olcumler[f] ??= []).push(k.olcumYaz(v, f, { gosterge, deger, guven, tarih, kaynak, not: "" }));
    },
    yaz(f, isler) {
      const l = (v.isler[f] ??= []);
      for (const i of isler) {
        const n = l.findIndex((x) => x.id === i.id);
        if (n < 0) l.push(i);
        else l[n] = i;
      }
      return isler.at(-1);
    },
    ac: (f, cozum, ek = {}) => d.yaz(f, k.isAc(v, f, { cozum, hipotez: "artar", kontrol: "2027-02-20", ...ek })),
    kapat(f, id, ek) {
      const s = k.isKapat(v, f, id, ek);
      if (s.ders) v.dersler.push(s.ders);
      return d.yaz(f, [s.is]);
    },
    isYap(f, once, sonra, { guven = "olcum", baska = "", cozum = "yorum-topla", gosterge = "yorum" } = {}) {
      d.olc(f, gosterge, once, "olcum", "2027-01-01");
      const i = d.ac(f, cozum, { kontrol: "2027-01-20", baslangic: "2027-01-02" });
      d.olc(f, gosterge, sonra, guven, "2027-01-20");
      return d.kapat(f, i.id, { baska });
    },
    cevapla(f, deger = "belirsiz") {
      for (const s of k.sorular(v)) d.degis(k.cevapla(v, f, s.id, deger, "x"));
      d.degis(k.cevapla(v, f, "nakit_riski", "yok", "x"));
    },
    degis(f) {
      v.firmalar[v.firmalar.findIndex((x) => x.id === f.id)] = f;
    },
  };
  return d;
}
const red = (is) => assert.throws(is, k.KuralHatasi);
const IZIN = { ad: true, calisma: true, rakamlar: true, tarih: null, not: null };

test("ölçüm: tanımsız gösterge, kaynaksız, gelecek tarihli, sayı olmayan ve bozuk tarihli kayıt reddedilir", () => {
  const d = defter(), f = d.firma();
  red(() => d.olc(f, "uydurma", 1));
  red(() => d.olc(f, "yorum", 1, "olcum", "2027-01-31", " "));
  red(() => d.olc(f, "yorum", 1, "olcum", "2027-02-01"));
  red(() => d.olc(f, "yorum", NaN));
  red(() => d.olc(f, "yorum", 1, "kesin"));
  red(() => d.olc(f, "yorum", 1, "olcum", "2027-02-30"));
});

test("iş: başlangıç değeri ya da hedef olmadan açılmaz", () => {
  const d = defter(), f = d.firma();
  red(() => d.ac(f, "yorum-topla"));
  const i = d.ac(f, "ilan", { hedef: 150 });
  assert.deepEqual([i.hedef, i.sonuc, i.id], [150, "acik", "is-001"]);
  red(() => d.ac(f, "ilan", { hedef: 1, kontrol: "2027-01-31" }));
});

test("iş: sonraki ölçüm olmadan kapanmaz, iki kez kapanmaz", () => {
  const d = defter(), f = d.firma();
  d.olc(f, "yorum", 3, "olcum", "2027-01-01");
  const i = d.ac(f, "yorum-topla", { baslangic: "2027-01-02", kontrol: "2027-01-20" });
  red(() => d.kapat(f, i.id));
  d.olc(f, "yorum", 9, "olcum", "2027-01-20");
  d.kapat(f, i.id);
  red(() => d.kapat(f, i.id));
});

test("iş: sonucu kod hesaplar", () => {
  const d = defter();
  assert.equal(d.isYap(d.firma("a"), 10, 15).sonuc, "ise_yaradi");
  assert.equal(d.isYap(d.firma("b"), 10, 10.5).sonuc, "belirsiz");
  assert.equal(d.isYap(d.firma("c"), 10, 5).sonuc, "yaramadi");
  assert.equal(d.isYap(d.firma("d"), 60, 15, { cozum: "hizli-yanit", gosterge: "donus_dk" }).sonuc, "ise_yaradi");
  assert.equal(k.degerlendir(null, 5, null, "artmali"), "belirsiz");
  assert.equal(k.degerlendir(0, 3, null, "artmali"), "ise_yaradi");
  assert.equal(k.degerlendir(100, 90, 95, "azalmali"), "ise_yaradi");
  assert.equal(k.degerlendir(1, 9, 5, "bilgi"), "belirsiz");
});

test("iş: beyan veya aynı anda değişen başka şey zayıf kanıttır", () => {
  const d = defter();
  assert.equal(d.isYap(d.firma("a"), 1, 9).kanit, "guclu");
  assert.equal(d.isYap(d.firma("b"), 1, 9, { guven: "beyan" }).kanit, "zayif");
  assert.equal(d.isYap(d.firma("c"), 1, 9, { baska: "reklam da vardı" }).kanit, "zayif");
});

test("iş: aynı göstergedeki iki açık iş birbirini işaretler", () => {
  const d = defter(), f = d.firma();
  d.olc(f, "musteri", 4);
  d.ac(f, "ilan", { gosterge: "musteri" });
  d.ac(f, "reklam");
  assert.ok(d.v.isler[f].every((i) => i.baska_degisen));
});

test("çözüm düzeyi kanıtla değişir, işe yaramayan önerilmez", () => {
  const d = defter();
  assert.equal(k.cozumDuzeyi(d.v, "yorum-topla"), "denenmedi");
  d.isYap(d.firma("a"), 3, 9);
  assert.equal(k.cozumDuzeyi(d.v, "yorum-topla"), "ilk işaret");
  d.isYap(d.firma("b"), 3, 9);
  d.isYap(d.firma("c"), 3, 9);
  assert.equal(k.cozumDuzeyi(d.v, "yorum-topla"), "kanıtlı");

  const z = defter();
  for (const f of "abc") z.isYap(z.firma(f), 3, 9, { guven: "beyan" });
  assert.equal(k.cozumDuzeyi(z.v, "yorum-topla"), "ilk işaret");

  const y = defter();
  for (const f of "abc") y.isYap(y.firma(f), 9, 3);
  assert.equal(k.cozumDuzeyi(y.v, "yorum-topla"), "işe yaramıyor");
  assert.ok(!k.oneriler(y.v, y.firma("d")).some((x) => x.id === "yorum-topla"));
});

test("ders dayanakla doğrulanır veya çürür; iş kapanırken yazılır", () => {
  const dayanak = (...l) => ({ dayanak: l.map(([firma, destekler]) => ({ firma, is: null, destekler, tarih: "" })) });
  assert.equal(k.dersDurumu(dayanak(["a", true])), "hipotez");
  assert.equal(k.dersDurumu(dayanak(["a", true], ["b", true], ["c", true])), "doğrulandı");
  assert.equal(k.dersDurumu(dayanak(["a", true], ["b", false], ["c", false])), "çürüdü");
  const d = defter(), f = d.firma();
  d.olc(f, "yorum", 3, "olcum", "2027-01-01");
  const i = d.ac(f, "yorum-topla", { baslangic: "2027-01-02", kontrol: "2027-01-20" });
  d.olc(f, "yorum", 9, "olcum", "2027-01-20");
  assert.equal(d.kapat(f, i.id, { ders: " Kısa sor " }).ders, "ders-001");
  assert.equal(d.v.dersler[0].metin, "Kısa sor");
});

test("evre ve sıradaki adım kayıttan çıkar", () => {
  const d = defter(), f = d.firma();
  assert.deepEqual([k.evreBul(d.v, f).no, k.siradaki(d.v, f).metin], [1, "Nakde bak"]);
  d.cevapla(f);
  for (const x of ["yorum", "musteri", "donus_dk"]) d.olc(f, x, 5);
  assert.equal(k.evreBul(d.v, f).no, 2);
  for (const t of ["2027-01-17", "2027-01-24"]) d.olc(f, "musteri", 5, "olcum", t);
  assert.equal(k.evreBul(d.v, f).no, 3);
  d.ac(f, "ilan", { hedef: 150, baslangic: "2027-01-02", kontrol: "2027-01-20" });
  assert.equal(k.siradaki(d.v, f).tur, "kapat");
});

test("nakit riski varsa yalnız para çözümleri önerilir", () => {
  const d = defter();
  assert.deepEqual(k.oneriler(d.v, d.firma("a", { nakit_riski: "var" })).map((x) => x.id), ["nakit"]);
});

test("teşhis: kanıtsız veya tanımsız cevap yazılmaz, eksik teşhis puan üretmez", () => {
  const d = defter(), f = d.firma();
  for (const [alan, deger, kanit] of [["satis.surec", "var", ""], ["uydurma", "var", "x"], ["toString", "var", "x"], ["satis.surec", "belki", "x"], ["satis.surec", "toString", "x"], ["nakit_riski", "belirsiz", "x"]]) {
    red(() => k.cevapla(d.v, f, alan, deger, kanit));
  }
  assert.equal(k.teshisPuani(d.v, k.firmaBul(d.v, f)), null);
  d.cevapla(f, "var");
  assert.equal(k.teshisPuani(d.v, k.firmaBul(d.v, f)).toplam, 42);
  const y = k.cevapla(d.v, f, "kaynak_takibi", "var", "defter");
  assert.deepEqual([y.temel.kaynak_takibi, y.kanitlar.kaynak_takibi.kanit], [true, "defter"]);
  assert.equal(k.firmaBul(d.v, f).temel.kaynak_takibi, null, "eski kayıt yerinde değişmez");
});

test("vitrin: izinsiz firma ve iç bilgiler hiç çıkmaz", () => {
  const d = defter();
  d.isYap(d.firma("gizli"), 3, 9);
  assert.deepEqual(k.vitrin(d.v).firmalar, []);
  assert.ok(!JSON.stringify(k.vitrin(d.v)).includes("GIZLI"));
  d.isYap(d.firma("a", { izin: IZIN, nakit_riski: "var" }), 3, 9);
  const m = JSON.stringify(k.vitrin(d.v));
  for (const gizli of ["nakit", "evre", "teshis", "maliyet", "hipotez"]) assert.ok(!m.includes(gizli), gizli);
});

test("vitrin: rakam yalnız izin ve güçlü kanıtla çıkar", () => {
  const d = defter();
  d.isYap(d.firma("a", { izin: IZIN }), 3, 97);
  d.isYap(d.firma("b", { izin: IZIN }), 3, 88, { guven: "beyan" });
  d.isYap(d.firma("c", { izin: { ...IZIN, rakamlar: false } }), 3, 77);
  const v = Object.fromEntries(k.vitrin(d.v).firmalar.map((f) => [f.id, f.sonuclar]));
  assert.equal(v.a[0].sonra, 97);
  assert.deepEqual([v.b, v.c], [[], []]);
  assert.ok(!/88|77/.test(JSON.stringify(k.vitrin(d.v))));
});

test("vitrin: kendi işimiz, işi olmayan firma ve firmanın eski işi sayılmaz", () => {
  const d = defter();
  d.isYap(d.firma("biz", { izin: IZIN, kendi: true }), 3, 9);
  d.firma("bos", { izin: IZIN });
  d.isYap(d.firma("a", { izin: IZIN }), 3, 9);
  assert.deepEqual([k.vitrin(d.v).firma_sayisi, k.vitrin(d.v).olculen_is], [1, 1]);
  d.v.isler.a[0].yapan = "firma";
  assert.deepEqual([k.vitrin(d.v).firmalar, k.vitrin(d.v).olculen_is], [[], 0]);
});
