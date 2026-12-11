import { HORARIO_VALIDO, diaPorValor } from "./config";
import type { Filme, Resposta } from "./tipos";

type Resultado = { ok: true; dados: Resposta } | { ok: false; erro: string };

const texto = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) || undefined : undefined;

/** Confere tudo que chega do navegador antes de salvar. */
export function validarResposta(entrada: unknown): Resultado {
  if (!entrada || typeof entrada !== "object") return { ok: false, erro: "corpo inválido" };
  const o = entrada as Record<string, unknown>;

  const sessao = typeof o.sessao === "string" && /^[a-zA-Z0-9-]{8,64}$/.test(o.sessao) ? o.sessao : null;
  if (!sessao) return { ok: false, erro: "sessão inválida" };
  if (typeof o.aceitou !== "boolean") return { ok: false, erro: "faltou a resposta" };

  const recado = texto(o.recado, 1000);
  if (!o.aceitou) return { ok: true, dados: { sessao, aceitou: false, recado } };

  const atividade = o.atividade === "filme" || o.atividade === "conversar" ? o.atividade : null;
  if (!atividade) return { ok: false, erro: "atividade inválida" };

  const dia = typeof o.dia === "string" && diaPorValor(o.dia) ? o.dia : null;
  const horario = typeof o.horario === "string" && HORARIO_VALIDO.test(o.horario) ? o.horario : null;
  if (!dia || !horario) return { ok: false, erro: "dia ou horário inválido" };

  let filme: Filme | null = null;
  if (atividade === "filme") {
    const f = (o.filme ?? {}) as Record<string, unknown>;
    const titulo = texto(f.titulo, 200);
    if (!titulo) return { ok: false, erro: "faltou o filme" };
    filme = {
      id: typeof f.id === "number" && Number.isInteger(f.id) && f.id > 0 ? f.id : null,
      titulo,
      ano: typeof f.ano === "string" && /^\d{4}$/.test(f.ano) ? f.ano : undefined,
      poster: typeof f.poster === "string" && /^\/[\w.-]{1,80}$/.test(f.poster) ? f.poster : null,
    };
  }

  const comida = texto(o.comida, 80);

  return { ok: true, dados: { sessao, aceitou: true, atividade, filme, dia, horario, comida, recado } };
}
