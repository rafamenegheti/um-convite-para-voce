"use client";

import { AnimatePresence, motion } from "motion/react";
import { config, diaPorValor, jaPassou } from "@/lib/config";
import { brilhosNoElemento, vibrar } from "../Brilhos";
import { BarraInferior, Botao, Rotulo, useAgora } from "./ui";

const TODAS = config.horarios.flatMap((g) => g.opcoes as readonly string[]);

export function Quando({
  dia,
  horario,
  onDia,
  onHorario,
  onContinuar,
}: {
  dia: string | null;
  horario: string | null;
  onDia: (d: string) => void;
  onHorario: (h: string) => void;
  onContinuar: () => void;
}) {
  const agora = useAgora(30_000);
  const passou = (d: string, h: string) => agora > 0 && jaPassou(d, h, agora);

  const diaOk = dia && !passou(dia, "23:59") ? dia : null;
  const horarioOk = diaOk && horario && !passou(diaOk, horario) ? horario : null;
  const pronto = !!(diaOk && horarioOk);
  const personalizado = !!horarioOk && !TODAS.includes(horarioOk);
  const tudoPassou = config.dias.every((d) => passou(d.valor, "23:59"));
  const d = diaPorValor(diaOk);

  return (
    <>
      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-[calc(max(env(safe-area-inset-top),14px)+64px)] [scrollbar-width:none]">
        <h1 className="titulo text-[40px]">Quando? <span className="emoji">🗓️</span></h1>
        <p className="mt-2 text-[15.5px] font-semibold leading-snug text-white/70">
          escolhe o dia e o horário que ficar melhor pra você
        </p>

        <div className="mt-7 grid grid-cols-3 gap-3">
          {config.dias.map((item, i) => {
            const indisponivel = passou(item.valor, "23:59");
            const sel = diaOk === item.valor;
            return (
              <motion.button
                key={item.valor}
                disabled={indisponivel}
                onClick={(e) => {
                  vibrar(10);
                  brilhosNoElemento(e.currentTarget, 10);
                  onDia(item.valor);
                }}
                aria-pressed={sel}
                initial={{ opacity: 0, y: 24 }}
                animate={{
                  opacity: indisponivel ? 0.35 : 1,
                  y: sel ? -8 : 0,
                  rotate: sel ? (i - 1) * 2 - 1 : 0,
                  scale: sel ? 1.06 : 1,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: sel ? 0 : 0.08 * i }}
                whileTap={{ scale: 0.95 }}
                className={`folha relative text-center ${
                  sel ? "z-10 shadow-[0_0_0_3px_#ff94c9,0_22px_44px_-12px_rgba(255,100,180,0.9)]" : ""
                }`}
              >
                <div className="folha-topo pb-1.5 pt-[18px] text-[12px] font-black tracking-[0.14em]">
                  {item.semana.toUpperCase()}
                </div>
                <div className={`fonte-display pt-2 text-[46px] font-semibold leading-none ${indisponivel ? "line-through" : ""}`}>
                  {item.dia}
                </div>
                <div className="pb-3 pt-1 text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-tinta-500">
                  {item.mes}
                </div>
                <AnimatePresence>
                  {sel && (
                    <motion.span
                      initial={{ scale: 0, rotate: -40 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 14 }}
                      className="absolute -right-2.5 -top-3 text-[26px] drop-shadow-[0_3px_6px_rgba(120,0,60,0.45)]"
                    >
                      💖
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {tudoPassou && (
          <p className="vidro mt-6 rounded-2xl p-4 text-center text-[14.5px] font-semibold text-white/80">
            ops, esses dias já passaram 😅 me chama que a gente marca outro!
          </p>
        )}

        <AnimatePresence>
          {diaOk && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="mt-9 space-y-6"
            >
              {config.horarios.map((grupo) => (
                <div key={grupo.titulo}>
                  <Rotulo>
                    {grupo.emoji} {grupo.titulo}
                  </Rotulo>
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {grupo.opcoes.map((h) => {
                      const indisponivel = passou(diaOk, h);
                      const sel = horarioOk === h;
                      return (
                        <motion.button
                          key={h}
                          disabled={indisponivel}
                          whileTap={{ scale: 0.9 }}
                          animate={{ scale: sel ? 1.06 : 1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                          onClick={() => {
                            vibrar(8);
                            onHorario(h);
                          }}
                          aria-pressed={sel}
                          className={`rounded-2xl py-3 text-[15.5px] font-extrabold tabular-nums ${
                            sel ? "botao-magico text-white" : "vidro text-white/90"
                          } ${indisponivel ? "line-through opacity-30" : ""}`}
                        >
                          {h}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <label
                className={`flex items-center justify-between gap-3 rounded-2xl py-2 pl-4 pr-2 ${
                  personalizado ? "botao-magico" : "vidro"
                }`}
              >
                <span className="text-[15px] font-extrabold">⏰ outro horário</span>
                <input
                  type="time"
                  step={300}
                  value={personalizado ? (horarioOk ?? "") : ""}
                  onChange={(e) => e.target.value && onHorario(e.target.value)}
                  aria-label="Escolher outro horário"
                  className="min-h-[42px] min-w-[104px] rounded-xl bg-white/12 px-3 text-center text-[16px] font-bold text-white outline-none [color-scheme:dark]"
                />
              </label>
              {horario && !horarioOk && (
                <p className="text-center text-[13.5px] font-bold text-rosa-200">esse horário já passou 😅 escolhe outro?</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BarraInferior>
        <AnimatePresence initial={false}>
          {pronto && d && (
            <motion.p
              key="resumo"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden text-center text-[15px] font-bold text-white/85"
            >
              <span className="mb-3 block">
                📅 {d.semana}, {d.dia}/12 às {horarioOk}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
        <Botao disabled={!pronto} onClick={onContinuar}>
          {pronto ? "Continuar →" : !diaOk ? "escolhe o dia 🗓️" : "escolhe o horário ⏰"}
        </Botao>
      </BarraInferior>
    </>
  );
}
