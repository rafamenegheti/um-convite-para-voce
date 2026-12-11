"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Recarrega a lista de respostas sozinha, a cada 20 segundos. */
export function Atualizar() {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => router.refresh(), 20_000);
    return () => clearInterval(t);
  }, [router]);
  return <p className="mt-2 text-[12.5px] font-semibold text-white/45">atualiza sozinho a cada 20s 🔄</p>;
}
