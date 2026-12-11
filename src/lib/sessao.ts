import type { Resposta } from "./tipos";

// Guarda no próprio celular dela: o id da resposta e o que ela já enviou.
// Assim, se ela abrir o link de novo, vê o encontro marcado (e pode mudar).

const CHAVE = "convite-encontro:v1";

export type Salvo = { sessao: string; enviada?: Resposta };

function novoId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const pedaco = () => Math.random().toString(36).slice(2, 10).padEnd(8, "0");
  return `${pedaco()}-${pedaco()}-${pedaco()}-${pedaco()}`;
}

export function guardar(s: Salvo) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(s));
  } catch {}
}

export function lerSalvo(): Salvo {
  try {
    // abrir com ?reset no fim do link apaga a resposta deste aparelho (bom pra testar)
    const url = new URL(window.location.href);
    if (url.searchParams.has("reset")) {
      localStorage.removeItem(CHAVE);
      url.searchParams.delete("reset");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
    const s = JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Salvo | null;
    if (s && typeof s.sessao === "string") return s;
  } catch {}
  const novo: Salvo = { sessao: novoId() };
  guardar(novo);
  return novo;
}

export async function enviarResposta(r: Resposta) {
  const res = await fetch("/api/resposta", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as { ok: boolean; salvo: boolean };
}

/** Lê o que está salvo sem criar nada. */
function lerSemCriar(): Salvo | null {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Salvo | null;
    return s && typeof s.sessao === "string" ? s : null;
  } catch {
    return null;
  }
}

export function temRespostaSalva() {
  if (new URLSearchParams(window.location.search).has("reset")) return false;
  return !!lerSemCriar()?.enviada;
}

/** Se a resposta foi excluída no banco, esquece ela neste aparelho (o convite recomeça). */
export async function conferirRespostaNoServidor() {
  const s = lerSemCriar();
  if (!s?.enviada) return;
  try {
    const res = await fetch(`/api/resposta?sessao=${encodeURIComponent(s.sessao)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return;
    const dados = (await res.json()) as { existe: boolean | null };
    if (dados.existe === false) guardar({ sessao: s.sessao });
  } catch {}
}
