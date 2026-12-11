"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import type { Atividade as TipoAtividade } from "@/lib/tipos";
import { brilhosNoElemento, vibrar } from "../Brilhos";
import { Unicornio } from "../Unicornio";
import { Rotulo } from "./ui";

export function Atividade({
  valor,
  onEscolher,
}: {
  valor: TipoAtividade | null;
  onEscolher: (a: TipoAtividade) => void;
}) {
  const [escolhida, setEscolhida] = useState<TipoAtividade | null>(valor);
  const indo = useRef(false);

  function escolher(a: TipoAtividade, el: HTMLElement) {
    if (indo.current) return;
    indo.current = true;
    setEscolhida(a);
    vibrar(14);
    brilhosNoElemento(el, 16);
    setTimeout(() => onEscolher(a), 560);
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 pb-10 pt-[calc(max(env(safe-area-inset-top),14px)+64px)] [scrollbar-width:none]">
      <motion.div
        className="mx-auto w-[110px]"
        initial={{ scale: 0.5, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.05 }}
      >
        <Unicornio humor={escolhida ? "apaixonado" : "radiante"} />
      </motion.div>
      <h1 className="titulo mt-1 text-center text-[36px]">
        Ebaaa!! <span className="emoji">🎉</span>
        <br />E o que a gente faz?
      </h1>
      <p className="mt-2.5 text-center text-[15.5px] font-semibold text-white/70">
        cada um na sua casa, mas juntinhos 💻💕
      </p>

      <div className="mt-7 grid gap-4">
        <Opcao
          ativa={escolhida === "conversar"}
          rotulo="videochamada"
          titulo="Só conversar"
          emoji="💬"
          texto="papo bom, risada e sem hora pra acabar"
          ilustracao={<Baloes />}
          atraso={0.15}
          onClick={(el) => escolher("conversar", el)}
        />
        <Opcao
          ativa={escolhida === "filme"}
          rotulo="cineminha"
          titulo="Assistir um filme"
          emoji="🍿"
          texto="eu compartilho a tela na salinha e a gente assiste juntinho, comentando tudo"
          ilustracao={<Pipoca />}
          atraso={0.25}
          onClick={(el) => escolher("filme", el)}
        />
      </div>
    </div>
  );
}

function Opcao({
  ativa,
  rotulo,
  titulo,
  emoji,
  texto,
  ilustracao,
  atraso,
  onClick,
}: {
  ativa: boolean;
  rotulo: string;
  titulo: string;
  emoji: string;
  texto: string;
  ilustracao: ReactNode;
  atraso: number;
  onClick: (el: HTMLElement) => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0, scale: ativa ? 1.03 : 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 20, delay: ativa ? 0 : atraso }}
      whileTap={{ scale: 0.97 }}
      onClick={(e) => onClick(e.currentTarget)}
      aria-pressed={ativa}
      className={`vidro relative flex w-full items-center gap-2 rounded-[28px] py-5 pl-5 pr-3 text-left ${
        ativa ? "borda-arcoiris shadow-[0_0_44px_-6px_rgba(255,140,210,0.7)]" : ""
      }`}
    >
      <div className="min-w-0 flex-1">
        <Rotulo>{rotulo}</Rotulo>
        <h3 className="fonte-display mt-1 text-[25px] font-semibold leading-[1.08]">
          {titulo} <span className="inline-block">{emoji}</span>
        </h3>
        <p className="mt-1.5 text-[14.5px] font-semibold leading-snug text-white/70">{texto}</p>
      </div>
      <div className="w-[96px] shrink-0">{ilustracao}</div>
      <AnimatePresence>
        {ativa && (
          <motion.span
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute -right-1.5 -top-1.5 grid size-8 place-items-center rounded-full bg-white text-[15px] font-black text-rosa-500 shadow-[0_4px_14px_rgba(255,100,180,0.6)]"
          >
            ✓
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function Baloes() {
  return (
    <svg viewBox="0 0 96 84" className="w-full overflow-visible" aria-hidden>
      <g className="balao-a">
        <rect x="2" y="6" width="62" height="36" rx="18" fill="#ff9fcf" />
        <path d="M14 37 L8 52 L28 40 Z" fill="#ff9fcf" />
        <g fill="#fff">
          <circle className="ponto-digitando" cx="20" cy="24" r="4.2" />
          <circle className="ponto-digitando" cx="33" cy="24" r="4.2" />
          <circle className="ponto-digitando" cx="46" cy="24" r="4.2" />
        </g>
      </g>
      <g className="balao-b">
        <rect x="30" y="42" width="62" height="34" rx="17" fill="#b9a2ff" />
        <path d="M82 70 L90 84 L70 74 Z" fill="#b9a2ff" />
        <path d="M61 66 C52 60 54 52 61 56.5 C68 52 70 60 61 66 Z" fill="#fff" />
        <path d="M45 56 h6 M71 56 h6" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
    </svg>
  );
}

function Pipoca() {
  return (
    <svg viewBox="0 0 96 96" className="w-full overflow-visible" aria-hidden>
      <defs>
        <clipPath id="recorte-balde">
          <path d="M20 46 H76 L68 92 H28 Z" />
        </clipPath>
      </defs>
      <g fill="#fff6dc" stroke="#f1d39a" strokeWidth="1.2">
        <circle className="pipoca-pula" cx="40" cy="24" r="5" style={{ "--px": "-8px" } as React.CSSProperties} />
        <circle className="pipoca-pula" cx="56" cy="22" r="4.5" style={{ "--px": "7px" } as React.CSSProperties} />
        <circle className="pipoca-pula" cx="48" cy="20" r="4" style={{ "--px": "2px" } as React.CSSProperties} />
      </g>
      <g fill="#fff8e8" stroke="#f1d39a" strokeWidth="1.2">
        <circle cx="30" cy="42" r="9" />
        <circle cx="45" cy="35" r="10.5" />
        <circle cx="61" cy="40" r="9.5" />
        <circle cx="38" cy="46" r="8" />
        <circle cx="54" cy="47" r="8" />
        <circle cx="70" cy="47" r="7" />
        <circle cx="24" cy="49" r="6.5" />
      </g>
      <g clipPath="url(#recorte-balde)">
        <rect x="16" y="44" width="64" height="50" fill="#fff" />
        <g fill="#ff6f9f">
          <path d="M22 44 h9 l-3 50 h-9 Z" />
          <path d="M40 44 h9 l-1 50 h-9 Z" />
          <path d="M58 44 h9 l1 50 h-9 Z" />
          <path d="M76 44 h9 l3 50 h-9 Z" />
        </g>
      </g>
      <rect x="17" y="43" width="62" height="8" rx="4" fill="#ff8fb5" />
    </svg>
  );
}
