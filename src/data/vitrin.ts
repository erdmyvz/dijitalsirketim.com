import ham from "./vitrin.json";

/**
 * Büyüyen Sistem'in ürettiği, yayın izni verilmiş veri.
 *
 * `vitrin.json` ELLE DÜZENLENMEZ. Sistem klasöründe şu komut yazar:
 *   python3 araclar/sistem.py vitrin --site ~/YAVUZ/dijitalsirketim
 *
 * Süzgeç orada çalışır: ad ve çalışma izni olmayan işletme dosyaya hiç
 * girmez; rakam ise yalnızca rakam izni ve iki gerçek ölçüm varsa
 * `sonuclar` içinde gelir. İşe yaramayan iş de aynı listede durur.
 */

export type VitrinSonuc = {
  gosterge: string;
  birim: string;
  once: number | null;
  once_tarih: string | null;
  sonra: number;
  sonra_tarih: string;
  sonuc: string;
};

export type VitrinFirma = {
  id: string;
  yapilanlar: { baslik: string; baslangic: string; durum: string }[];
  sonuclar: VitrinSonuc[];
  siradaki: { baslik: string; olcu: string; kontrol: string }[];
};

const FIRMALAR: VitrinFirma[] = ham.firmalar;

export function vitrinFirmasi(id: string): VitrinFirma | undefined {
  return FIRMALAR.find((f) => f.id === id);
}
