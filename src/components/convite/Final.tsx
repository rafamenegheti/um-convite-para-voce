"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { linkGoogleAgenda, montarEvento } from "@/lib/agenda";
import { config, diaPorValor, momento, textoComida } from "@/lib/config";
import type { Atividade, Filme } from "@/lib/tipos";
import { Unicornio } from "../Unicornio";
import { useAgora } from "./ui";

const CORES_CONFETE = ["#ff9ecf", "#ffd59e", "#fff3a0", "#a8f0dc", "#9ed8ff", "#c8b3ff", "#ffffff", "#ff6fb5"];

async function comemorar() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const confete = (await import("canvas-confetti")).default;
  const base = { colors: CORES_CONFETE, zIndex: 70, disableForReducedMotion: true };

  confete({ ...base, particleCount: 110, spread: 85, startVelocity: 50, origin: { x: 0.5, y: 0.62 } });
  setTimeout(() => {
    confete({ ...base, particleCount: 50, angle: 62, spread: 60, startVelocity: 55, origin: { x: 0, y: 0.8 } });
    confete({ ...base, particleCount: 50, angle: 118, spread: 60, startVelocity: 55, origin: { x: 1, y: 0.8 } });
  }, 280);
  setTimeout(() => {
    const unicornio = confete.shapeFromText({ text: "🦄", scalar: 2.4 });
    const coracao = confete.shapeFromText({ text: "💖", scalar: 2.4 });
    confete({
      ...base,
      shapes: [unicornio, coracao],
      scalar: 2.4,
      particleCount: 22,
      spread: 110,
      startVelocity: 38,
      gravity: 0.75,
      ticks: 280,
      flat: true,
      origin: { x: 0.5, y: 0.55 },
    });
  }, 650);
}

export function Final({
  atividade,
  filme,
  dia,
  horario,
  comida,
  comemorarAoAbrir,
  onMudar,
}: {
  atividade: Atividade;
  filme: Filme | null;
  dia: string;
  horario: string;
  comida: string | null;
  comemorarAoAbrir: boolean;
  onMudar: () => void;
}) {
  const d = diaPorValor(dia);
  const alvo = momento(dia, horario).getTime();
  const tituloFilme = atividade === "filme" ? (filme?.titulo ?? null) : null;
  const evento = montarEvento({ dia, horario, atividade, filme: tituloFilme });
  const google = linkGoogleAgenda(evento);
  const ics = `/api/agenda?${new URLSearchParams({
    dia,
    horario,
    atividade,
    ...(tituloFilme ? { filme: tituloFilme } : {}),
  }).toString()}`;

  useEffect(() => {
    if (!comemorarAoAbrir) return;
    const t = setTimeout(comemorar, 250);
    return () => clearTimeout(t);
  }, [comemorarAoAbrir]);

  return (
    <div className="flex-1 overflow-y-auto px-5 pb-10 pt-[max(env(safe-area-inset-top),28px)] text-center [scrollbar-width:none]">
      {comemorarAoAbrir && <UnicornioVoador />}

      <motion.div
        className="mx-auto mt-2 w-[150px]"
        initial={{ scale: 0.3, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 10, delay: 0.1 }}
      >
        <Unicornio humor="apaixonado" />
      </motion.div>

      <motion.h1
        className="titulo mt-1 text-[48px]"
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 14, delay: 0.25 }}
      >
        É um <span className="destaque">encontro!!</span> <span className="emoji">💖</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mt-3 space-y-1 text-[16.5px] font-bold text-white/85"
      >
        <p>
          📅 {d?.semana}, {d?.dia} de dezembro · {horario}
        </p>
        <p>{tituloFilme ? `🍿 ${tituloFilme}` : "💬 só a gente conversando"}</p>
        {comida && <p>{textoComida(comida)}</p>}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Contagem alvo={alvo} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, type: "spring", stiffness: 160, damping: 18 }}
      >
        <Salinha alvo={alvo} filme={!!tituloFilme} />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-6">
        <p className="text-[12.5px] font-extrabold uppercase tracking-[0.15em] text-rosa-200/85">📅 salvar na agenda</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <a
            href={google}
            target="_blank"
            rel="noopener noreferrer"
            className="vidro flex min-h-[52px] items-center justify-center rounded-2xl px-2 text-[14.5px] font-extrabold active:scale-95"
          >
            Google Agenda
          </a>
          <a
            href={ics}
            className="vidro flex min-h-[52px] items-center justify-center rounded-2xl px-2 text-[14.5px] font-extrabold active:scale-95"
          >
            iPhone / outros
          </a>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-9 font-mao text-[28px] leading-none text-rosa-100"
      >
        mal posso esperar 🦄✨
      </motion.p>

      <button
        onClick={onMudar}
        className="mt-6 text-[14px] font-bold text-white/50 underline decoration-white/25 underline-offset-4"
      >
        mudar alguma coisa
      </button>
    </div>
  );
}

function Contagem({ alvo }: { alvo: number }) {
  const agora = useAgora(1000);
  if (!agora) return <div className="mt-6 h-[74px]" />;
  const falta = alvo - agora;

  if (falta <= 0) {
    return (
      <motion.p
        className="mt-6 text-[20px] font-extrabold text-rosa-100"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        É agora!! corre pra salinha 💖
      </motion.p>
    );
  }

  const partes: [string, number][] = [
    ["dias", Math.floor(falta / 86_400_000)],
    ["horas", Math.floor(falta / 3_600_000) % 24],
    ["min", Math.floor(falta / 60_000) % 60],
    ["seg", Math.floor(falta / 1000) % 60],
  ];

  return (
    <div className="mt-6">
      <p className="text-[12.5px] font-extrabold uppercase tracking-[0.15em] text-rosa-200/85">⏳ faltam</p>
      <div className="mt-3 grid grid-cols-4 gap-2.5">
        {partes.map(([rotulo, valor]) => (
          <div key={rotulo} className="vidro rounded-2xl py-3">
            <div className="fonte-display text-[30px] font-semibold leading-none tabular-nums">
              {String(valor).padStart(2, "0")}
            </div>
            <div className="mt-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-white/55">{rotulo}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Salinha({ alvo, filme }: { alvo: number; filme: boolean }) {
  const agora = useAgora(30_000);
  const link = config.salinha.link.trim();
  const ehAgora = agora > 0 && alvo - agora < 15 * 60_000;

  return (
    <div className="vidro borda-arcoiris mt-7 rounded-[28px] p-5 text-left">
      <div className="flex items-center gap-3.5">
        <motion.div
          className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#8d8bff] to-[#c06bff] text-[28px] shadow-[0_10px_24px_-8px_rgba(140,110,255,0.9)]"
          animate={{ rotate: [0, -6, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
        >
          🚪
        </motion.div>
        <div className="min-w-0">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-rosa-200/85">nossa salinha</p>
          <p className="fonte-display text-[23px] font-semibold leading-tight">
            {config.salinha.nome ? `no ${config.salinha.nome}` : "online"} 💜
          </p>
        </div>
      </div>

      {link ? (
        <>
          <p className="mt-3.5 text-[15px] font-semibold leading-snug text-white/75">
            {filme
              ? "na hora marcada é só entrar por aqui. eu compartilho a tela e a gente assiste juntinho 🍿"
              : "na hora marcada é só entrar por aqui. vou estar te esperando 🥹"}
          </p>
          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.96 }}
            animate={ehAgora ? { scale: [1, 1.04, 1] } : undefined}
            transition={ehAgora ? { duration: 1, repeat: Infinity } : undefined}
            className="botao-magico mt-4 flex min-h-[56px] items-center justify-center gap-2 rounded-full px-5 text-[17px] font-extrabold text-white"
          >
            {ehAgora ? "Entrar agora! 💖" : "Entrar na salinha →"}
          </motion.a>
        </>
      ) : (
        <p className="mt-3.5 text-[15px] font-semibold leading-snug text-white/75">
          o link da salinha chega pra você antes do encontro 😉
        </p>
      )}
    </div>
  );
}

const ARCO_IRIS = ["#ff9ecf", "#ffc79e", "#fff1a0", "#a8f0dc", "#9ed0ff", "#c8b3ff"];

/** Um unicórnio cruzando a tela e deixando um arco-íris. */
function UnicornioVoador() {
  const [tela] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisivel(false), 4200);
    return () => clearTimeout(t);
  }, []);

  if (!visivel) return null;
  const { w, h } = tela;
  const caminho = `M ${-70} ${h * 0.82} C ${w * 0.25} ${h * 0.98}, ${w * 0.6} ${h * 0.2}, ${w + 80} ${h * 0.16}`;

  return createPortal(
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[65] overflow-hidden">
      <svg className="voo-rastro absolute inset-0" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {ARCO_IRIS.map((cor, i) => (
          <path
            key={cor}
            d={caminho}
            pathLength={1}
            stroke={cor}
            strokeWidth={6.5}
            strokeLinecap="round"
            fill="none"
            transform={`translate(0 ${(i - 2.5) * 6})`}
            className="voo-faixa"
          />
        ))}
      </svg>
      <div className="voo-unicornio" style={{ offsetPath: `path("${caminho}")` }}>
        <span className="block -scale-x-100 text-[58px] leading-none">🦄</span>
      </div>
    </div>,
    document.body,
  );
}
