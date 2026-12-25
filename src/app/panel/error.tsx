"use client";

/** Beklenmeyen hata: ayrıntı günlükte, ekranda yol gösteren tek cümle. */
export default function PanelHatasi({ reset }: { reset: () => void }) {
  return (
    <div className="rounded-2xl border border-red-900/40 bg-yuzey-2 p-6">
      <h1 className="font-semibold">Panel açılamadı</h1>
      <p className="mt-2 text-sm text-zinc-400">
        Kayıtlara ulaşılamadı. Yazdığın bir şey varsa kaydedilmemiş olabilir;
        sayfayı yenileyip kontrol et.
      </p>
      <button
        onClick={reset}
        className="mt-5 min-h-11 rounded-full bg-indigo-500 px-5 text-sm font-semibold text-white hover:bg-indigo-400"
      >
        Yeniden dene
      </button>
    </div>
  );
}
