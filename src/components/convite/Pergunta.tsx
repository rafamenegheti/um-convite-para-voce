"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { config } from "@/lib/config";
import { vibrar } from "../Brilhos";
import { Unicornio } from "../Unicornio";
import { Botao } from "./ui";

const TEXTO =
  "Eu sei que tem uns bons quilômetros entre a gente… mas fiquei pensando: e se a distância fosse só um detalhe?";

export function Pergunta({ onSim, onNao }: { onSim: () => void; onNao: () => void }) {
  const [digitado, setDigitado] = useState(0);
  const [confirmandoNao, setConfirmandoNao] = useState(false);
  const pronto = digitado >= TEXTO.length;

  // efeito máquina de escrever (toque na carta pra pular)
  useEffect(() => {
    if (pronto) return;
    const anterior = TEXTO[digitado - 1];
    const pausa = anterior === "…" || anterior === ":" ? 380 : anterior === "," ? 160 : 26;
    const t = setTimeout(() => setDigitado((d) => Math.min(TEXTO.length, d + 1)), digitado === 0 ? 700 : pausa);
    return () => clearTimeout(t);
  }, [digitado, pronto]);

  return (
    <div className="flex flex-1 flex-col justify-center px-5 pb-6 pt-[max(env(safe-area-inset-top),20px)]">
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.86, rotate: -4 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 14 }}
        onClick={() => setDigitado(TEXTO.length)}
        className="carta relative mt-24 w-full rounded-[30px] px-6 pb-6 pt-9"
      >
        <span className="fita -left-4 top-5 w-[92px] -rotate-[32deg]" />
        <span className="fita menta -bottom-2 -right-4 w-[78px] -rotate-[34deg]" />

        <motion.div
          className="absolute -top-[103px] right-3 w-[128px]"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 160, damping: 12 }}
        >
          <Unicornio humor={confirmandoNao ? "triste" : pronto ? "feliz" : "radiante"} patinhas />
        </motion.div>

        <p className="font-mao text-[32px] leading-none text-rosa-500">
          Oi{config.nomeDela ? `, ${config.nomeDela}` : ""}! 🌙
        </p>

        <p className="mt-3 min-h-[4.9em] font-mao text-[24px] leading-[1.2] text-tinta-700" aria-label={TEXTO}>
          <span aria-hidden className={pronto ? "" : "cursor-maquina"}>
            {TEXTO.slice(0, digitado)}
          </span>
        </p>

        <AnimatePresence>
          {pronto && (
            <motion.div
              initial="escondido"
              animate="visivel"
              variants={{ visivel: { transition: { staggerChildren: 0.12 } } }}
            >
              <motion.h2
                variants={APARECER}
                className="fonte-display mt-1 text-[37px] font-semibold leading-[1.02] tracking-[-0.03em] text-tinta-900"
              >
                Quer ter um <span className="destaque">encontro</span> comigo?
              </motion.h2>
              <motion.p variants={APARECER} className="mt-2 text-[14px] font-bold text-tinta-500">
                (a distância, mas valendo 💕)
              </motion.p>
              <motion.div variants={APARECER} className="mt-6 space-y-2">
                <Botao
                  onClick={(e) => {
                    e.stopPropagation();
                    vibrar(16);
                    onSim();
                  }}
                >
                  Quero! 💖
                </Botao>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmandoNao(true);
                  }}
                  className="w-full rounded-full py-3 text-[15px] font-bold text-tinta-500 underline decoration-tinta-500/30 underline-offset-4"
                >
                  não quero
                </button>
              </motion.div>
              <motion.p variants={APARECER} className="mt-2 text-right font-mao text-[23px] text-tinta-700">
                com carinho{config.nomeDele ? `, ${config.nomeDele}` : ""} 🦄
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ConfirmarNao
        aberto={confirmandoNao}
        onFechar={() => setConfirmandoNao(false)}
        onSim={() => {
          setConfirmandoNao(false);
          onSim();
        }}
        onNao={() => {
          setConfirmandoNao(false);
          onNao();
        }}
      />
    </div>
  );
}

const APARECER = {
  escondido: { opacity: 0, y: 14 },
  visivel: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 200, damping: 20 } },
};

function ConfirmarNao({
  aberto,
  onFechar,
  onSim,
  onNao,
}: {
  aberto: boolean;
  onFechar: () => void;
  onSim: () => void;
  onNao: () => void;
}) {
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {aberto && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#090414]/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onFechar}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-nao"
            className="relative w-full max-w-[440px] rounded-t-[34px] border-t border-white/15 bg-gradient-to-b from-[#2b1856] to-[#170c33] px-6 pb-[max(env(safe-area-inset-bottom),22px)] pt-[74px] text-center shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.6)]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-[58px] left-1/2 w-[120px] -translate-x-1/2">
              <Unicornio humor="triste" />
            </div>
            <h3 id="titulo-nao" className="titulo text-[32px]">
              Tem certeza? <span className="emoji">🥺</span>
            </h3>
            <p className="mt-2 text-[16px] font-semibold leading-snug text-white/75">
              Tá tudo bem se não quiser, viu?
              <br />
              Sem pressão nenhuma 💜
            </p>
            <div className="mt-6 space-y-2.5">
              <Botao onClick={onSim}>Peraí, quero sim! 💖</Botao>
              <button
                onClick={onNao}
                className="w-full rounded-full border border-white/15 py-3.5 text-[15px] font-bold text-white/75"
              >
                Tenho certeza
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
