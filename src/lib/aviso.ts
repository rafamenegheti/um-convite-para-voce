import { diaPorValor, textoComida } from "./config";
import type { Resposta } from "./tipos";

/**
 * (Opcional) Manda uma notificação pro seu celular pelo ntfy.sh quando ela responder.
 * Instale o app "ntfy", assine um tópico com nome difícil de adivinhar
 * e coloque esse nome em NTFY_TOPIC.
 */
export async function avisarNoCelular(r: Resposta) {
  const topico = process.env.NTFY_TOPIC?.trim();
  if (!topico) return;
  const servidor = (process.env.NTFY_SERVER?.trim() || "https://ntfy.sh").replace(/\/+$/, "");

  const linhas: string[] = [];
  let titulo: string;
  let tags: string[];

  if (r.aceitou) {
    const dia = diaPorValor(r.dia);
    titulo = "Ela topou o encontro!!";
    tags = ["unicorn", "sparkling_heart", "tada"];
    linhas.push(
      r.atividade === "filme"
        ? `🍿 Filme: ${r.filme?.titulo ?? "?"}${r.filme?.ano ? ` (${r.filme.ano})` : ""}`
        : "💬 Só conversar",
    );
    linhas.push(`📅 ${dia ? `${dia.semana}, ${dia.dia}/12` : r.dia} às ${r.horario}`);
    if (r.comida) linhas.push(textoComida(r.comida));
  } else {
    titulo = "Ela respondeu o convite";
    tags = ["purple_heart"];
    linhas.push("Dessa vez ela disse que não. Tá tudo bem 💜");
  }
  if (r.recado) linhas.push(`💌 Recado: ${r.recado}`);

  await fetch(servidor, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      topic: topico,
      title: titulo,
      message: linhas.join("\n"),
      tags,
      priority: r.aceitou ? 5 : 3,
    }),
    signal: AbortSignal.timeout(6000),
  });
}
