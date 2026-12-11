"use client";

/* eslint-disable @next/next/no-img-element */
import { motion, type HTMLMotionProps } from "motion/react";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { posterUrl, type Filme } from "@/lib/tipos";

export function Botao({ children, className = "", ...props }: HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileTap={props.disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 500, damping: 26 }}
      className={`botao-magico flex min-h-[58px] w-full items-center justify-center gap-2 rounded-full px-6 text-[18px] font-extrabold tracking-[-0.01em] text-white ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function Rotulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[12.5px] font-extrabold uppercase tracking-[0.15em] text-rosa-200/85 ${className}`}>
      {children}
    </p>
  );
}

export function Topo({ progresso, onVoltar }: { progresso: number; onVoltar: () => void }) {
  const pct = Math.min(1, Math.max(0, progresso)) * 100;
  return (
    <div className="flex items-center gap-4 px-5 pb-3 pt-[max(env(safe-area-inset-top),14px)]">
      <motion.button
        whileTap={{ scale: 0.88 }}
        onClick={onVoltar}
        aria-label="Voltar"
        className="vidro grid size-11 shrink-0 place-items-center rounded-full text-white"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </motion.button>

      <div className="relative mr-3 h-3 flex-1" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className="absolute inset-0 rounded-full bg-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.35)]" />
        <motion.div
          className="arco-iris absolute inset-y-0 left-0 rounded-full shadow-[0_0_14px_rgba(255,170,220,0.65)]"
          initial={false}
          animate={{ width: `${Math.max(pct, 5)}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 17 }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2"
          initial={false}
          animate={{ left: `calc(${pct}% - 17px)` }}
          transition={{ type: "spring", stiffness: 80, damping: 17 }}
        >
          <motion.span
            className="block -scale-x-100 text-[28px] leading-none drop-shadow-[0_2px_8px_rgba(255,120,200,0.7)]"
            animate={{ y: [0, -4, 0], rotate: [0, -6, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          >
            🦄
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}

export function BarraInferior({ children }: { children: ReactNode }) {
  return <div className="relative z-10 px-5 pb-[max(env(safe-area-inset-bottom),18px)] pt-3">{children}</div>;
}

export function Poster({
  filme,
  tamanho = "w342",
  className = "",
}: {
  filme: Filme;
  tamanho?: "w185" | "w342" | "w500";
  className?: string;
}) {
  const [quebrou, setQuebrou] = useState(false);
  if (!filme.poster || quebrou) {
    return (
      <div className={`poster-vazio flex flex-col items-center justify-center gap-1.5 p-2 text-center ${className}`}>
        <span className="text-[30px] leading-none drop-shadow">{filme.emoji ?? "🎬"}</span>
        <span className="fonte-display line-clamp-3 text-[13px] font-semibold italic leading-tight text-white drop-shadow">
          {filme.titulo}
        </span>
      </div>
    );
  }
  return (
    <img
      src={posterUrl(filme.poster, tamanho)}
      alt={`Pôster de ${filme.titulo}`}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setQuebrou(true)}
      className={`bg-white/10 object-cover ${className}`}
    />
  );
}

/** "Agora", atualizado a cada `intervalo` ms (sem quebrar a renderização no servidor). */
export function useAgora(intervalo = 60_000) {
  return useSyncExternalStore(
    (avisar) => {
      const t = setInterval(avisar, intervalo);
      return () => clearInterval(t);
    },
    () => Math.floor(Date.now() / intervalo) * intervalo,
    () => 0,
  );
}

export function Carregando({ texto = "enviando" }: { texto?: string }) {
  return (
    <span className="flex items-center gap-2">
      {texto}
      <span className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-white"
            animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </span>
    </span>
  );
}
