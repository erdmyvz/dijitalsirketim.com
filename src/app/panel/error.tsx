"use client";

/** Beklenmeyen hata: ayrıntı günlükte, ekranda yol gösteren tek cümle. */
export default function PanelHatasi({ reset }: { reset: () => void }) {
  return (
    <div className="rounded-3xl bg-kagit p-6">
      <h1 className="font-semibold">Panel açılamadı</h1>
      <p className="mt-2 text-sm text-soluk">
        Kayıtlara ulaşılamadı. Yazdığın bir şey varsa kaydedilmemiş olabilir;
        sayfayı yenileyip kontrol et.
      </p>
      <button
        onClick={reset}
        className="mt-5 min-h-11 rounded-full bg-gece px-5 text-sm font-semibold text-white hover:bg-gece-acik"
      >
        Yeniden dene
      </button>
    </div>
  );
}
