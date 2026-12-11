"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Unicornio } from "../Unicornio";
import { Carregando } from "./ui";

export function Recusa({
  estado,
  onTentarDeNovo,
  onEnviarRecado,
  onMudeiDeIdeia,
}: {
  estado: "enviando" | "ok" | "erro";
  onTentarDeNovo: () => void;
  onEnviarRecado: (recado: string) => Promise<boolean>;
  onMudeiDeIdeia: () => void;
}) {
  const [recado, setRecado] = useState("");
  const [envioRecado, setEnvioRecado] = useState<"parado" | "enviando" | "ok" | "erro">("parado");

  async function enviar() {
    if (!recado.trim() || envioRecado === "enviando") return;
    setEnvioRecado("enviando");
    setEnvioRecado((await onEnviarRecado(recado.trim())) ? "ok" : "erro");
  }

  return (
    <div className="flex flex-1 flex-col justify-center overflow-y-auto px-6 pb-8 pt-[max(env(safe-area-inset-top),24px)] text-center [scrollbar-width:none]">
      <motion.div
        className="mx-auto w-[136px]"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 14 }}
      >
        <Unicornio humor="triste" />
      </motion.div>

      <h1 className="titulo mt-2 text-[44px]">Tudo bem <span className="emoji">💜</span></h1>
      <p className="mx-auto mt-3 max-w-[320px] text-[16.5px] font-semibold leading-snug text-white/75">
        Obrigado por responder com sinceridade, de verdade. O unicórnio já tá bem (quase) 🦄
      </p>

      <p className="mt-3 h-5 text-[13px] font-bold text-white/45">
        {estado === "enviando" && <Carregando texto="avisando" />}
        {estado === "ok" && "resposta enviada ✓"}
        {estado === "erro" && (
          <button onClick={onTentarDeNovo} className="text-rosa-200 underline underline-offset-4">
            não consegui enviar 😕 tocar pra tentar de novo
          </button>
        )}
      </p>

      <div className="mt-6 text-left">
        <p className="text-[12.5px] font-extrabold uppercase tracking-[0.15em] text-rosa-200/85">
          💌 quer deixar um recadinho? (opcional)
        </p>
        <textarea
          value={recado}
          onChange={(e) => {
            setRecado(e.target.value);
            if (envioRecado !== "enviando") setEnvioRecado("parado");
          }}
          maxLength={500}
          rows={3}
          placeholder="pode falar o que quiser 🙂"
          className="vidro mt-3 w-full resize-none rounded-[20px] px-4 py-3.5 text-[16px] font-semibold leading-snug text-white outline-none placeholder:text-white/40 focus:border-rosa-300/70"
        />
        <button
          onClick={enviar}
          disabled={!recado.trim() || envioRecado === "enviando" || envioRecado === "ok"}
          className="vidro mt-3 flex min-h-[52px] w-full items-center justify-center rounded-full text-[15.5px] font-extrabold text-white disabled:opacity-50"
        >
          {envioRecado === "enviando" ? (
            <Carregando texto="enviando" />
          ) : envioRecado === "ok" ? (
            "recadinho entregue ✓"
          ) : envioRecado === "erro" ? (
            "não foi 😕 tentar de novo"
          ) : (
            "enviar recadinho"
          )}
        </button>
      </div>

      <button
        onClick={onMudeiDeIdeia}
        className="mt-8 text-[15px] font-bold text-white/60 underline decoration-white/25 underline-offset-4"
      >
        mudei de ideia! 🙈
      </button>
    </div>
  );
}
