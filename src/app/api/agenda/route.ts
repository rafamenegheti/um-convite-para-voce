import type { NextRequest } from "next/server";
import { gerarICS, montarEvento } from "@/lib/agenda";
import { HORARIO_VALIDO, diaPorValor } from "@/lib/config";

// Arquivo .ics para "Adicionar ao calendário" (iPhone, Outlook, etc.)
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const dia = p.get("dia") ?? "";
  const horario = p.get("horario") ?? "";
  const atividade = p.get("atividade") === "filme" ? "filme" : "conversar";
  const filme = p.get("filme")?.slice(0, 200) || null;

  if (!diaPorValor(dia) || !HORARIO_VALIDO.test(horario)) {
    return new Response("dia ou horário inválido", { status: 400 });
  }

  const ics = gerarICS(montarEvento({ dia, horario, atividade, filme }));
  return new Response(ics, {
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'inline; filename="encontro.ics"',
      "cache-control": "no-store",
    },
  });
}
