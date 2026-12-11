import type { NextRequest } from "next/server";
import { buscarFilmes, tmdbConfigurado } from "@/lib/tmdb";

export async function GET(req: NextRequest) {
  const busca = (req.nextUrl.searchParams.get("q") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);

  if (!tmdbConfigurado()) return Response.json({ configurado: false, resultados: [] });
  if (busca.length < 2) return Response.json({ configurado: true, resultados: [] });

  try {
    const resultados = await buscarFilmes(busca.toLocaleLowerCase("pt-BR"));
    return Response.json({ configurado: true, resultados });
  } catch (erro) {
    console.error("[encontro] erro na busca do TMDB:", erro);
    return Response.json({ configurado: true, erro: true, resultados: [] }, { status: 502 });
  }
}
