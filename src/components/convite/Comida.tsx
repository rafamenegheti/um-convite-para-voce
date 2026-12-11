"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { COMIDAS, DECIDIR_NA_HORA } from "@/lib/config";
import { brilhosNoElemento, vibrar } from "../Brilhos";
import { Unicornio } from "../Unicornio";
import { BarraInferior, Botao, Rotulo } from "./ui";

const NOMES = COMIDAS.map((c) => `${c.emoji} ${c.nome}`);

export function Comida({
  comida,
  onComida,
  onContinuar,
}: {
  comida: string | null;
  onComida: (c: string) => void;
  onContinuar: () => void;
}) {
  const personalizada = !!comida && comida !== DECIDIR_NA_HORA && !NOMES.includes(comida);
  const [outra, setOutra] = useState(personalizada ? comida : "");

  function escolher(valor: string, el?: HTMLElement) {
    vibrar(10);
    if (el) brilhosNoElemento(el, 10, ["😋", "✨", "💖", "🍽️"]);
    onComida(valor);
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-[calc(max(env(safe-area-inset-top),14px)+64px)] [scrollbar-width:none]">
        <div className="flex items-end gap-2">
          <h1 className="titulo flex-1 text-[38px]">
            O que você vai querer comer? <span className="emoji">😋</span>
          </h1>
          <div className="-mb-1 w-[70px] shrink-0">
            <Unicornio humor={comida ? "radiante" : "feliz"} brilhos={false} />
          </div>
        </div>
        <p className="mt-2 text-[15.5px] font-semibold leading-snug text-white/70">
          cada um pede o seu e a gente come junto na chamada 🍽️
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {COMIDAS.map((c, i) => {
            const valor = `${c.emoji} ${c.nome}`;
            const sel = comida === valor;
            return (
              <motion.button
                key={valor}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0, scale: sel ? 1.04 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: sel ? 0 : i * 0.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => escolher(valor, e.currentTarget)}
                aria-pressed={sel}
                className={`vidro relative flex items-center gap-3 rounded-[22px] px-4 py-3.5 text-left ${
                  sel ? "borda-arcoiris shadow-[0_0_30px_-6px_rgba(255,140,210,0.7)]" : ""
                }`}
              >
                <motion.span
                  className="text-[32px] leading-none"
                  animate={sel ? { rotate: [0, -14, 14, 0], scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {c.emoji}
                </motion.span>
                <span className="text-[15.5px] font-extrabold leading-tight">{c.nome}</span>
              </motion.button>
            );
          })}
        </div>

        <Rotulo className="mt-7">✍️ outra coisa</Rotulo>
        <input
          value={outra}
          onChange={(e) => {
            setOutra(e.target.value);
            if (e.target.value.trim()) onComida(e.target.value.trim().slice(0, 80));
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          maxLength={80}
          enterKeyHint="done"
          placeholder="ex: miojo gourmet 🍜"
          aria-label="Outra comida"
          className={`mt-3 w-full rounded-[20px] px-4 py-3.5 text-[16px] font-bold text-white outline-none placeholder:font-semibold placeholder:text-white/40 ${
            personalizada ? "borda-arcoiris vidro" : "vidro"
          }`}
        />

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={(e) => escolher(DECIDIR_NA_HORA, e.currentTarget)}
          aria-pressed={comida === DECIDIR_NA_HORA}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[16px] font-extrabold ${
            comida === DECIDIR_NA_HORA ? "botao-magico text-white" : "vidro text-white/90"
          }`}
        >
          🤷‍♀️ decidir na hora
        </motion.button>
      </div>

      <BarraInferior>
        <AnimatePresence initial={false}>
          {comida && (
            <motion.p
              key="comida"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden text-center text-[15px] font-bold text-white/85"
            >
              <span className="mb-3 block truncate">
                {comida === DECIDIR_NA_HORA ? "🤷‍♀️ decide na hora" : `😋 ${comida}`}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
        <Botao disabled={!comida} onClick={onContinuar}>
          {comida ? "Continuar →" : "escolhe a comida 😋"}
        </Botao>
      </BarraInferior>
    </>
  );
}
