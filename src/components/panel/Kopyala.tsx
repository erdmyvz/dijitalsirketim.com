"use client";

import { useState } from "react";

export default function Kopyala({ metin }: { metin: string }) {
  const [oldu, setOldu] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(metin);
        setOldu(true);
      }}
      className="min-h-11 rounded-full border border-hat px-5 text-sm font-semibold transition-colors hover:border-soluk"
    >
      <span role="status">{oldu ? "Kopyalandı" : "Metni kopyala"}</span>
    </button>
  );
}
