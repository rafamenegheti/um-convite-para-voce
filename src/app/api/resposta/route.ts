import { after, type NextRequest } from "next/server";
import { avisarNoCelular } from "@/lib/aviso";
import { bancoConfigurado, respostaExiste, salvarResposta } from "@/lib/db";
import { validarResposta } from "@/lib/validar";

export async function POST(req: Request) {
  let corpo: unknown;
  try {
    corpo = await req.json();
  } catch {
    return Response.json({ ok: false, erro: "json inválido" }, { status: 400 });
  }

  const v = validarResposta(corpo);
  if (!v.ok) return Response.json({ ok: false, erro: v.erro }, { status: 400 });

  const userAgent = req.headers.get("user-agent")?.slice(0, 300) ?? null;

  let salvo = false;
  try {
    salvo = await salvarResposta(v.dados, userAgent);
  } catch (erro) {
    console.error("[encontro] erro ao salvar no banco:", erro);
    return Response.json({ ok: false, erro: "não consegui salvar" }, { status: 500 });
  }

  // a notificação vai depois da resposta, sem atrasar nada pra ela
  after(() =>
    avisarNoCelular(v.dados).catch((erro) => console.error("[encontro] erro no aviso (ntfy):", erro)),
  );

  return Response.json({ ok: true, salvo });
}

/** O celular dela pergunta se a resposta salva ainda existe (se você excluiu, o convite recomeça). */
export async function GET(req: NextRequest) {
  const sessao = req.nextUrl.searchParams.get("sessao") ?? "";
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(sessao)) return Response.json({ existe: null }, { status: 400 });
  if (!bancoConfigurado()) return Response.json({ existe: null });
  try {
    return Response.json({ existe: await respostaExiste(sessao) }, { headers: { "cache-control": "no-store" } });
  } catch (erro) {
    console.error("[encontro] erro ao conferir resposta:", erro);
    return Response.json({ existe: null }, { status: 500 });
  }
}
