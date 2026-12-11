"use client";

import { config, diaPorValor, textoComida } from "@/lib/config";
import type { Atividade, Filme } from "@/lib/tipos";
import { Poster } from "./ui";

const BARRAS = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2];

export function Ingresso({
  atividade,
  filme,
  dia,
  horario,
  comida,
}: {
  atividade: Atividade;
  filme: Filme | null;
  dia: string;
  horario: string;
  comida?: string | null;
}) {
  const d = diaPorValor(dia);
  const eFilme = atividade === "filme" && filme;

  return (
    <div className="ingresso mx-auto w-full max-w-[360px]">
      <div className="ingresso-parte ingresso-cima holografico">
        <div className="relative flex gap-4 p-4 pb-5">
          {eFilme ? (
            <Poster filme={filme} className="h-[138px] w-[92px] shrink-0 rounded-xl shadow-[0_10px_20px_-8px_rgba(40,0,60,0.6)]" />
          ) : (
            <div className="grid h-[138px] w-[92px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rosa-300 via-lilas-300 to-[#8fb4ff] text-[46px] shadow-[0_10px_20px_-8px_rgba(40,0,60,0.6)]">
              💬
            </div>
          )}
          <div className="min-w-0 flex-1 py-1">
            <p className="text-[10.5px] font-black uppercase tracking-[0.22em] text-rosa-500">
              {eFilme ? "sessão especial" : "conversa marcada"}
            </p>
            <h3 className="fonte-display mt-1.5 line-clamp-3 text-[24px] font-semibold leading-[1.04] tracking-[-0.02em] text-tinta-900">
              {eFilme ? filme.titulo : "Só nós dois, papo infinito"}
            </h3>
            {eFilme && filme.ano && <p className="mt-1 text-[13px] font-extrabold text-tinta-500">{filme.ano}</p>}
            <p className="mt-2.5 font-mao text-[20px] leading-none text-tinta-700">
              {eFilme ? "pipoca liberada 🍿" : "sem hora pra acabar ✨"}
            </p>
            {comida && <p className="mt-2 line-clamp-2 text-[13px] font-extrabold leading-snug text-tinta-700">{textoComida(comida)}</p>}
          </div>
        </div>
      </div>

      <div className="ingresso-parte ingresso-baixo">
        <div className="picote" />
        <div className="grid grid-cols-3 gap-1 px-4 pt-4 text-center">
          <Info rotulo="dia" valor={d?.semana ?? dia} sub={d ? `${d.dia}/12` : ""} />
          <Info rotulo="hora" valor={horario} sub="Brasília" />
          <Info rotulo="onde" valor={config.salinha.nome || "online"} sub="salinha" />
        </div>
        <div className="mt-3 flex items-end justify-between gap-3 px-5 pb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-tinta-500">admite</p>
            <p className="fonte-display text-[24px] font-semibold leading-none text-rosa-500">2 💕</p>
          </div>
          <div className="flex h-9 items-stretch gap-[2px] opacity-85" aria-hidden>
            {BARRAS.map((w, i) => (
              <span key={i} className="rounded-[1px] bg-tinta-900" style={{ width: w * 1.5 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ rotulo, valor, sub }: { rotulo: string; valor: string; sub: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-tinta-500">{rotulo}</p>
      <p className="mt-0.5 truncate text-[16px] font-black text-tinta-900">{valor}</p>
      <p className="text-[12px] font-bold text-tinta-500">{sub}</p>
    </div>
  );
}
