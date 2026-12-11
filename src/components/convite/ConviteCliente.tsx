"use client";

import dynamic from "next/dynamic";
import type { Filme } from "@/lib/tipos";

// O convite roda só no navegador: ele lembra (no celular dela) se ela já respondeu.
const Convite = dynamic(() => import("./Convite"), {
  ssr: false,
  loading: () => (
    <div className="grid h-dvh place-items-center">
      <span className="animate-pulse text-[56px] drop-shadow-[0_0_24px_rgba(255,140,200,0.7)]">💌</span>
    </div>
  ),
});

export function ConviteCliente({ recomendados }: { recomendados: Filme[] }) {
  return <Convite recomendados={recomendados} />;
}
