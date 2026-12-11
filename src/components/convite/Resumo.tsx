"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Atividade, Filme } from "@/lib/tipos";
import { Ingresso } from "./Ingresso";
import { BarraInferior, Botao, Carregando, Rotulo } from "./ui";

export function Resumo({
  atividade,
  filme,
  dia,
  horario,
  comida,
  recado,
  onRecado,
  enviando,
  erro,
  onConfirmar,
}: {
  atividade: Atividade;
  filme: Filme | null;
  dia: string;
  horario: string;
  comida: string | null;
  recado: string;
  onRecado: (r: string) => void;
  enviando: boolean;
  erro: string | null;
  onConfirmar: () => void;
}) {
  return (
    <>
      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-[calc(max(env(safe-area-inset-top),14px)+64px)] [scrollbar-width:none]">
        <h1 className="titulo text-center text-[38px]">Então tá combinado? <span className="emoji">✨</span></h1>
        <p className="mt-2 text-center text-[15.5px] font-semibold text-white/70">confere seu ingresso 🎟️</p>

        <motion.div
          initial={{ y: 60, opacity: 0, rotate: -8, scale: 0.85 }}
          animate={{ y: 0, opacity: 1, rotate: -1.5, scale: 1 }}
          transition={{ type: "spring", stiffness: 110, damping: 13, delay: 0.1 }}
          className="mt-8"
        >
          <Ingresso atividade={atividade} filme={filme} dia={dia} horario={horario} comida={comida} />
        </motion.div>

        <label className="mt-10 block">
          <Rotulo>💌 quer deixar um recadinho? (opcional)</Rotulo>
          <textarea
            value={recado}
            onChange={(e) => onRecado(e.target.value)}
            maxLength={500}
            rows={3}
            placeholder={atividade === "filme" ? "ex: eu levo a pipoca 🍿" : "ex: vou fazer um chocolate quente ☕"}
            className="vidro mt-3 w-full resize-none rounded-[20px] px-4 py-3.5 text-[16px] font-semibold leading-snug text-white outline-none transition-colors placeholder:text-white/40 focus:border-rosa-300/70 focus:shadow-[0_0_0_4px_rgba(255,148,201,0.18)]"
          />
        </label>
      </div>

      <BarraInferior>
        <AnimatePresence>
          {erro && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }}
              exit={{ opacity: 0 }}
              className="mb-3 text-center text-[14px] font-bold text-rosa-200"
            >
              {erro}
            </motion.p>
          )}
        </AnimatePresence>
        <Botao onClick={onConfirmar} disabled={enviando}>
          {enviando ? <Carregando texto="enviando" /> : "Confirmar encontro 💖"}
        </Botao>
      </BarraInferior>
    </>
  );
}
