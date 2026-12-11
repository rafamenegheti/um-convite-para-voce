"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Filme } from "@/lib/tipos";
import { brilhosNoElemento, vibrar } from "../Brilhos";
import { Unicornio } from "../Unicornio";
import { BarraInferior, Botao, Poster, Rotulo } from "./ui";

type Resultado = { termo: string; estado: "ok" | "erro" | "sem-api"; filmes: Filme[] };

const GIROS = [-4, 2.5, -2];
const FITAS = ["", "menta", "lilas"];

const mesmoFilme = (a: Filme | null, b: Filme) =>
  !!a && (a.id !== null && b.id !== null ? a.id === b.id : a.titulo === b.titulo);

export function EscolherFilme({
  recomendados,
  filme,
  onFilme,
  onContinuar,
}: {
  recomendados: Filme[];
  filme: Filme | null;
  onFilme: (f: Filme) => void;
  onContinuar: () => void;
}) {
  const [busca, setBusca] = useState("");
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const termo = busca.trim().replace(/\s+/g, " ");
  const buscando = termo.length >= 2;
  const estado = !buscando ? "parado" : resultado?.termo === termo ? resultado.estado : "carregando";

  useEffect(() => {
    if (termo.length < 2) return;
    const controle = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/filmes?q=${encodeURIComponent(termo)}`, { signal: controle.signal });
        const dados = (await res.json()) as { configurado: boolean; erro?: boolean; resultados: Filme[] };
        if (!dados.configurado) setResultado({ termo, estado: "sem-api", filmes: [] });
        else if (!res.ok || dados.erro) setResultado({ termo, estado: "erro", filmes: [] });
        else setResultado({ termo, estado: "ok", filmes: dados.resultados });
      } catch {
        if (!controle.signal.aborted) setResultado({ termo, estado: "erro", filmes: [] });
      }
    }, 380);
    return () => {
      clearTimeout(t);
      controle.abort();
    };
  }, [termo]);

  function escolher(f: Filme, el?: HTMLElement | null) {
    vibrar(12);
    if (el) brilhosNoElemento(el, 12, ["🍿", "✨", "💖", "⭐"]);
    onFilme(f);
  }

  const usarDigitado = () => escolher({ id: null, titulo: termo, emoji: "🎬" });

  const recomendadoEscolhido = recomendados.find((r) => mesmoFilme(filme, r));
  const fala = recomendadoEscolhido?.frase
    ? recomendadoEscolhido.frase
    : filme
      ? "boa escolha!! já tô ansioso 🍿✨"
      : "esses três são incríveis, confia 🦄✨";

  return (
    <>
      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-[calc(max(env(safe-area-inset-top),14px)+64px)] [scrollbar-width:none]">
        <h1 className="titulo text-[40px]">Qual filme? <span className="emoji">🍿</span></h1>
        <p className="mt-2 text-[15.5px] font-semibold leading-snug text-white/70">
          o unicórnio separou umas sugestões, mas pode escolher qualquer um
        </p>

        <Rotulo className="mt-7 flex items-center gap-2">
          <span className="text-[16px]">🦄</span> o unicórnio recomenda
        </Rotulo>
        <div className="mt-5 grid grid-cols-3 gap-3.5 px-1">
          {recomendados.map((f, i) => (
            <motion.div
              key={f.id ?? f.titulo}
              initial={{ opacity: 0, y: 40, rotate: GIROS[i] * 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.12 + i * 0.09 }}
            >
              <Polaroid
                filme={f}
                giro={GIROS[i]}
                fita={FITAS[i]}
                selecionado={mesmoFilme(filme, f)}
                onClick={(el) => escolher(f, el)}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2">
          <div className="-mt-1 w-[52px] shrink-0">
            <Unicornio humor={filme ? "apaixonado" : "feliz"} brilhos={false} />
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={fala}
              initial={{ opacity: 0, x: -8, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="vidro origin-left rounded-[20px] rounded-tl-md px-4 py-3 text-[14.5px] font-bold leading-snug text-white/90"
            >
              {fala}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-9">
          <Rotulo>🔍 ou procura outro</Rotulo>
          <label className="vidro mt-3 flex items-center gap-3 rounded-[20px] px-4 py-3.5 transition-colors focus-within:border-rosa-300/70 focus-within:shadow-[0_0_0_4px_rgba(255,148,201,0.18)]">
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-rosa-200" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="search"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
              placeholder="ex: A Viagem de Chihiro"
              aria-label="Procurar filme pelo nome"
              className="min-w-0 flex-1 bg-transparent text-[16px] font-bold text-white outline-none placeholder:font-semibold placeholder:text-white/40 [&::-webkit-search-cancel-button]:hidden"
            />
            {busca && (
              <button
                onClick={() => setBusca("")}
                aria-label="Limpar busca"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15 text-[13px] font-black"
              >
                ✕
              </button>
            )}
          </label>

          <ResultadosBusca
            estado={estado}
            termo={termo}
            filmes={resultado?.termo === termo ? resultado.filmes : []}
            filme={filme}
            onEscolher={escolher}
            onUsarDigitado={usarDigitado}
          />
        </div>

        <p className="mt-10 text-center text-[11px] font-semibold leading-relaxed text-white/35">
          Filmes e pôsteres via TMDB. Este site usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.
        </p>
      </div>

      <BarraInferior>
        <AnimatePresence initial={false}>
          {filme && (
            <motion.div
              key="escolhido"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mb-3 flex items-center gap-3 px-1">
                <Poster filme={filme} tamanho="w185" className="h-[42px] w-[28px] shrink-0 rounded-md text-[10px]" />
                <p className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-white/90">
                  <span className="text-white/55">escolhido: </span>
                  {filme.titulo}
                </p>
                <span className="text-[18px]">✅</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <Botao disabled={!filme} onClick={onContinuar}>
          {filme ? "Esse aqui! →" : "escolhe um filme ✨"}
        </Botao>
      </BarraInferior>
    </>
  );
}

function Polaroid({
  filme,
  giro,
  fita,
  selecionado,
  onClick,
}: {
  filme: Filme;
  giro: number;
  fita: string;
  selecionado: boolean;
  onClick: (el: HTMLElement) => void;
}) {
  return (
    <motion.button
      onClick={(e) => onClick(e.currentTarget)}
      aria-pressed={selecionado}
      animate={{ y: selecionado ? -10 : 0, rotate: selecionado ? 0 : giro, scale: selecionado ? 1.07 : 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 17 }}
      whileTap={{ scale: 0.94 }}
      className={`polaroid relative block w-full text-left ${
        selecionado ? "z-10 shadow-[0_0_0_3px_#ff94c9,0_20px_44px_-10px_rgba(255,100,180,0.85)]" : ""
      }`}
    >
      <span className={`fita ${fita} -top-3 left-1/2 w-14 -translate-x-1/2 -rotate-[5deg]`} />
      <Poster filme={filme} className="aspect-[2/3] w-full rounded-[3px]" />
      <p className="mt-1.5 line-clamp-2 flex min-h-[2em] items-center justify-center px-0.5 text-center font-mao text-[16px] leading-[1] text-tinta-900 [text-wrap:balance]">
        {filme.titulo}
      </p>
      <AnimatePresence>
        {selecionado && (
          <motion.span
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 14 }}
            className="absolute -right-3 -top-3 text-[28px] drop-shadow-[0_3px_6px_rgba(120,0,60,0.45)]"
          >
            💖
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function ResultadosBusca({
  estado,
  termo,
  filmes,
  filme,
  onEscolher,
  onUsarDigitado,
}: {
  estado: "parado" | "carregando" | "ok" | "erro" | "sem-api";
  termo: string;
  filmes: Filme[];
  filme: Filme | null;
  onEscolher: (f: Filme, el?: HTMLElement | null) => void;
  onUsarDigitado: () => void;
}) {
  if (estado === "parado") {
    return (
      <p className="mt-3 px-1 text-[13.5px] font-semibold text-white/45">
        dá pra procurar pelo nome em português 🇧🇷
      </p>
    );
  }

  if (estado === "carregando") {
    return (
      <div className="mt-4 grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}>
            <div className="esqueleto aspect-[2/3] rounded-2xl" />
            <div className="esqueleto mt-2 h-3 w-4/5 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  const digitadoEscolhido = filme?.id === null && filme.titulo === termo;
  const botaoUsar = (texto: string) => (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onUsarDigitado}
      className={`mt-3 w-full rounded-2xl px-4 py-3.5 text-[14.5px] font-extrabold ${
        digitadoEscolhido ? "botao-magico text-white" : "vidro text-white/90"
      }`}
    >
      {digitadoEscolhido ? `✅ “${termo}” anotado!` : texto}
    </motion.button>
  );

  if (estado === "sem-api" || estado === "erro") {
    return (
      <div className="mt-4 text-center">
        <p className="text-[14.5px] font-semibold text-white/70">
          {estado === "sem-api"
            ? "a busca tá de folga hoje 😴 mas eu anoto o nome do filme pra você:"
            : "a busca deu uma travadinha 😵‍💫 mas eu anoto o nome assim mesmo:"}
        </p>
        {botaoUsar(`📝 usar “${termo}”`)}
      </div>
    );
  }

  if (filmes.length === 0) {
    return (
      <div className="mt-4 text-center">
        <p className="text-[14.5px] font-semibold text-white/70">não achei nada com esse nome 😿</p>
        {botaoUsar(`📝 usar “${termo}” mesmo assim`)}
      </div>
    );
  }

  return (
    <>
      <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4">
        {filmes.map((f, i) => {
          const sel = mesmoFilme(filme, f);
          return (
            <motion.button
              key={f.id ?? f.titulo}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 9) * 0.035 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => onEscolher(f, e.currentTarget)}
              aria-pressed={sel}
              className="text-left"
            >
              <div
                className={`relative overflow-hidden rounded-2xl ring-[3px] transition-shadow ${
                  sel ? "ring-rosa-300 shadow-[0_0_26px_rgba(255,140,200,0.6)]" : "ring-transparent"
                }`}
              >
                <Poster filme={f} tamanho="w185" className="aspect-[2/3] w-full" />
                {sel && (
                  <span className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-rosa-400 text-[12px] font-black text-white shadow">
                    ✓
                  </span>
                )}
              </div>
              <p className="mt-1.5 line-clamp-2 text-[12.5px] font-bold leading-tight text-white/90">{f.titulo}</p>
              {f.ano && <p className="text-[11.5px] font-semibold text-white/45">{f.ano}</p>}
            </motion.button>
          );
        })}
      </div>
      <div className="mt-4">{botaoUsar(`não achou? usar “${termo}” mesmo`)}</div>
    </>
  );
}
