"use client";

import { motion, useAnimate } from "motion/react";
import { useRef, useState } from "react";
import { config } from "@/lib/config";
import { brilhosNoElemento, vibrar } from "../Brilhos";

export function Envelope({ onAberto }: { onAberto: () => void }) {
  const [escopo, animar] = useAnimate<HTMLDivElement>();
  const abrindo = useRef(false);
  const [dica, setDica] = useState(true);

  async function abrir() {
    if (abrindo.current) return;
    abrindo.current = true;
    setDica(false);
    vibrar(20);

    const raiz = escopo.current;
    const selo = raiz.querySelector(".selo");
    const aba = raiz.querySelector<HTMLElement>(".env-aba");
    brilhosNoElemento(selo, 22, ["💖", "✨", "💗", "🦄", "✨", "⭐"]);

    await animar(".selo", { scale: [1, 1.35, 0], rotate: [0, -14, 24], opacity: [1, 1, 0] }, { duration: 0.5, ease: "easeInOut" });
    await animar(".env-aba", { rotateX: 90 }, { duration: 0.26, ease: "easeIn" });
    aba?.classList.add("aberta");
    await animar(".env-aba", { rotateX: 180 }, { duration: 0.34, ease: "easeOut" });
    aba?.style.setProperty("z-index", "1");
    await animar(".env-carta", { y: "-62%" }, { duration: 0.75, ease: [0.22, 1, 0.36, 1] });
    await animar(".env-carta", { scale: 1.06, rotate: -2 }, { duration: 0.22, ease: "easeOut" });
    onAberto();
  }

  return (
    <div ref={escopo} className="flex flex-1 flex-col items-center justify-center px-6 pb-12 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="font-mao text-[28px] leading-none text-rosa-200"
      >
        psiu… ✨
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="titulo mt-3 text-[42px]"
      >
        Chegou uma <span className="destaque">cartinha</span> pra você{config.nomeDela ? `, ${config.nomeDela}` : ""}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 40, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 110, damping: 13 }}
        className="mt-16"
      >
        <div className="animate-[flutuar-envelope_4.2s_ease-in-out_infinite]">
          <div
            className="envelope cursor-pointer select-none"
            role="button"
            tabIndex={0}
            aria-label="Abrir a cartinha"
            onClick={abrir}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && abrir()}
          >
            <div className="env-fundo" />
            <div className="env-carta">
              <div className="flex items-center justify-between px-4 pt-3">
                <span className="font-mao text-[22px] leading-none text-tinta-700">pra você ✨</span>
                <span className="text-[20px]">💌</span>
              </div>
            </div>
            <svg className="env-frente" viewBox="0 0 300 196" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="env-frente-cor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffd6e9" />
                  <stop offset="1" stopColor="#ffbfdc" />
                </linearGradient>
              </defs>
              <path
                d="M0 16 Q0 0 14 2 L150 112 L286 2 Q300 0 300 16 L300 182 Q300 196 286 196 L14 196 Q0 196 0 182 Z"
                fill="url(#env-frente-cor)"
              />
              <path d="M2 194 L150 100 L298 194" fill="none" stroke="rgba(200,60,130,0.16)" strokeWidth="2" />
              <path d="M14 2 L150 112 L286 2" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
            </svg>
            <div className="env-aba">
              <div />
            </div>
            <div className="selo" aria-hidden>
              <span className="relative drop-shadow-[0_1px_1px_rgba(80,0,40,0.4)]">🦄</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.p
        className="mt-14 text-[15px] font-bold text-white/80"
        initial={{ opacity: 0 }}
        animate={dica ? { opacity: [0.45, 1, 0.45] } : { opacity: 0 }}
        transition={dica ? { duration: 2.2, repeat: Infinity, delay: 1.2 } : { duration: 0.2 }}
      >
        toca no selinho pra abrir 💌
      </motion.p>
    </div>
  );
}
