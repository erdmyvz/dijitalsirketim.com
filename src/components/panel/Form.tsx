"use client";

import { startTransition, useActionState, type ReactNode } from "react";
import type { FormDurumu } from "@/app/panel/eylemler";

/**
 * Panel formlarının ortak kabuğu: bekleme, hata ve onay satırı.
 *
 * `action` yerine `onSubmit` ile gönderiliyor; React, `action` ile
 * gönderilen formu hata dönse bile boşaltır ve yazılan kaybolur.
 */
export default function Form({
  eylem,
  dugme,
  sade = false,
  children,
}: {
  eylem: (onceki: FormDurumu, form: FormData) => Promise<FormDurumu>;
  dugme: string;
  sade?: boolean;
  children?: ReactNode;
}) {
  const [durum, gonder, bekliyor] = useActionState(eylem, {});
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        startTransition(() => gonder(form));
      }}
    >
      {children}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          disabled={bekliyor}
          className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors disabled:opacity-50 ${
            sade
              ? "border border-cizgi text-zinc-200 hover:border-zinc-500"
              : "bg-indigo-500 text-white hover:bg-indigo-400"
          }`}
        >
          {bekliyor ? "Yazılıyor…" : dugme}
        </button>
        <p role="status" className="text-sm">
          {durum.hata && <span className="text-red-400">{durum.hata}</span>}
          {durum.tamam && (
            <span className="text-emerald-400">{durum.tamam}</span>
          )}
        </p>
      </div>
    </form>
  );
}
