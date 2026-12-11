import { cacheLife } from "next/cache";
import type { Filme } from "./tipos";

// Só usar no servidor (a chave do TMDB nunca vai pro navegador).

const API = "https://api.themoviedb.org/3";

/** Os três recomendados. Os dados daqui são usados se o TMDB não estiver configurado. */
export const RECOMENDADOS: Filme[] = [
  {
    id: 141,
    titulo: "Donnie Darko",
    ano: "2001",
    poster: "/j2AtZFsflxiluaNtajMTI0Avm8C.jpg",
    fundo: "/msCHK5Kh1YbdZ0zPJ2nzPUhhSN9.jpg",
    frase: "mistério, viagem no tempo e um coelho meio assustador 🐰🌀",
    emoji: "🐰",
  },
  {
    id: 585,
    titulo: "Monstros S.A.",
    ano: "2001",
    poster: "/5p6cdAeUevsLOX0oI1T4JIul4QO.jpg",
    fundo: "/c7VbRPlev1bRfKvTxr98erw5T7B.jpg",
    frase: "fofura nível máximo: o Sulley, o Mike e a Boo 💙👾",
    emoji: "👾",
  },
  {
    id: 2062,
    titulo: "Ratatouille",
    ano: "2007",
    poster: null,
    fundo: null,
    frase: "um ratinho chef que cozinha melhor que a gente 🐭🍝",
    emoji: "🐭",
  },
];

function chave() {
  return (process.env.TMDB_API_KEY || process.env.TMDB_TOKEN || "").trim();
}

export function tmdbConfigurado() {
  return chave().length > 0;
}

async function tmdb<T>(caminho: string, params: Record<string, string>): Promise<T> {
  const k = chave();
  const url = new URL(API + caminho);
  for (const [nome, valor] of Object.entries(params)) url.searchParams.set(nome, valor);

  const headers: Record<string, string> = { accept: "application/json" };
  // Aceita tanto a "API Key" (v3) quanto o "Token de leitura" (v4, começa com eyJ)
  if (k.startsWith("eyJ")) headers.authorization = `Bearer ${k}`;
  else url.searchParams.set("api_key", k);

  const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`TMDB respondeu ${res.status}`);
  return (await res.json()) as T;
}

type FilmeTMDB = {
  id: number;
  title?: string;
  original_title?: string;
  release_date?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
};

function simplificar(f: FilmeTMDB): Filme {
  return {
    id: f.id,
    titulo: f.title || f.original_title || "Sem título",
    tituloOriginal: f.original_title,
    ano: f.release_date?.slice(0, 4) || undefined,
    poster: f.poster_path ?? null,
    fundo: f.backdrop_path ?? null,
  };
}

/** Os recomendados com título e pôster em português (pôster brasileiro quando existir). */
export async function filmesRecomendados(): Promise<Filme[]> {
  "use cache";
  cacheLife("days");

  if (!tmdbConfigurado()) return RECOMENDADOS;

  return Promise.all(
    RECOMENDADOS.map(async (r) => {
      try {
        const f = simplificar(await tmdb<FilmeTMDB>(`/movie/${r.id}`, { language: "pt-BR" }));
        return {
          ...r,
          titulo: f.titulo,
          tituloOriginal: f.tituloOriginal,
          ano: f.ano ?? r.ano,
          poster: f.poster ?? r.poster,
          fundo: f.fundo ?? r.fundo,
        };
      } catch {
        return r;
      }
    }),
  );
}

/** Busca por nome (funciona com o nome em português). */
export async function buscarFilmes(busca: string): Promise<Filme[]> {
  "use cache";
  cacheLife("hours");

  const dados = await tmdb<{ results: FilmeTMDB[] }>("/search/movie", {
    query: busca,
    language: "pt-BR",
    include_adult: "false",
    page: "1",
  });
  const lista = dados.results.map(simplificar);
  // quem tem pôster aparece primeiro
  return [...lista.filter((f) => f.poster), ...lista.filter((f) => !f.poster)].slice(0, 18);
}
