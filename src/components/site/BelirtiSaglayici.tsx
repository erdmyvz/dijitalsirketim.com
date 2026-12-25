"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { BELIRTI_GRUPLARI } from "@/data/site";

export type SayiBiliyor = "evet" | "hayir" | null;

type Deger = {
  belirtiId: string;
  /** Ziyaretçi kendisi seçti mi? Seçmediyse forma taşınmaz. */
  secildi: boolean;
  biliyor: SayiBiliyor;
  sec: (id: string) => void;
  cevapla: (c: SayiBiliyor) => void;
};

const Baglam = createContext<Deger | null>(null);

/**
 * Üstteki ön muayenede seçilen belirtiyi alttaki forma taşır. Yalnızca
 * bellekte durur: çerez ya da tarayıcı kaydı yok (bkz. /gizlilik).
 */
export default function BelirtiSaglayici({ children }: { children: ReactNode }) {
  const [belirtiId, setBelirtiId] = useState(BELIRTI_GRUPLARI[1].belirtiler[0].id);
  const [secildi, setSecildi] = useState(false);
  const [biliyor, setBiliyor] = useState<SayiBiliyor>(null);

  return (
    <Baglam.Provider
      value={{
        belirtiId,
        secildi,
        biliyor,
        sec: (id) => {
          setBelirtiId(id);
          setSecildi(true);
          setBiliyor(null);
        },
        cevapla: (c) => {
          setBiliyor(c);
          setSecildi(true);
        },
      }}
    >
      {children}
    </Baglam.Provider>
  );
}

export function useBelirti() {
  const d = useContext(Baglam);
  if (!d) throw new Error("useBelirti, BelirtiSaglayici içinde kullanılmalı.");
  return d;
}
