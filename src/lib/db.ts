import { neon } from "@neondatabase/serverless";
import type { Resposta } from "./tipos";

// Banco: Neon (Postgres). Basta definir DATABASE_URL — a tabela é criada sozinha.

export type LinhaResposta = {
  sessao: string;
  aceitou: boolean;
  atividade: string | null;
  filme_id: number | null;
  filme_titulo: string | null;
  filme_ano: string | null;
  filme_poster: string | null;
  dia: string | null;
  horario: string | null;
  recado: string | null;
  comida: string | null;
  user_agent: string | null;
  criado_em: string;
  atualizado_em: string;
};

function urlDoBanco() {
  return (process.env.DATABASE_URL || process.env.POSTGRES_URL || "").trim();
}

export function bancoConfigurado() {
  return urlDoBanco().length > 0;
}

let tabelaPronta: Promise<unknown> | null = null;

function conectar() {
  const sql = neon(urlDoBanco());
  if (!tabelaPronta) {
    tabelaPronta = sql`
      CREATE TABLE IF NOT EXISTS respostas (
        sessao        TEXT PRIMARY KEY,
        aceitou       BOOLEAN NOT NULL,
        atividade     TEXT,
        filme_id      INTEGER,
        filme_titulo  TEXT,
        filme_ano     TEXT,
        filme_poster  TEXT,
        dia           TEXT,
        horario       TEXT,
        recado        TEXT,
        user_agent    TEXT,
        criado_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
        atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
      )`
      .then(() => sql`ALTER TABLE respostas ADD COLUMN IF NOT EXISTS comida TEXT`)
      .catch((erro) => {
      tabelaPronta = null;
      throw erro;
    });
  }
  return { sql, pronto: tabelaPronta };
}

/** Salva (ou atualiza, se ela mudar de ideia) a resposta. Retorna false se não há banco configurado. */
export async function salvarResposta(r: Resposta, userAgent: string | null): Promise<boolean> {
  if (!bancoConfigurado()) {
    console.info("[encontro] DATABASE_URL não configurada — resposta recebida:", JSON.stringify(r));
    return false;
  }
  const { sql, pronto } = conectar();
  await pronto;
  const f = r.filme ?? null;
  await sql`
    INSERT INTO respostas
      (sessao, aceitou, atividade, filme_id, filme_titulo, filme_ano, filme_poster, dia, horario, comida, recado, user_agent)
    VALUES
      (${r.sessao}, ${r.aceitou}, ${r.atividade ?? null}, ${f?.id ?? null}, ${f?.titulo ?? null},
       ${f?.ano ?? null}, ${f?.poster ?? null}, ${r.dia ?? null}, ${r.horario ?? null}, ${r.comida ?? null}, ${r.recado ?? null}, ${userAgent})
    ON CONFLICT (sessao) DO UPDATE SET
      aceitou = EXCLUDED.aceitou,
      atividade = EXCLUDED.atividade,
      filme_id = EXCLUDED.filme_id,
      filme_titulo = EXCLUDED.filme_titulo,
      filme_ano = EXCLUDED.filme_ano,
      filme_poster = EXCLUDED.filme_poster,
      dia = EXCLUDED.dia,
      horario = EXCLUDED.horario,
      comida = EXCLUDED.comida,
      recado = EXCLUDED.recado,
      user_agent = EXCLUDED.user_agent,
      atualizado_em = now()`;
  return true;
}

export async function listarRespostas(): Promise<LinhaResposta[]> {
  const { sql, pronto } = conectar();
  await pronto;
  const linhas = await sql`
    SELECT sessao, aceitou, atividade, filme_id, filme_titulo, filme_ano, filme_poster, dia, horario,
           comida, recado, user_agent, criado_em::text AS criado_em, atualizado_em::text AS atualizado_em
    FROM respostas
    ORDER BY atualizado_em DESC
    LIMIT 100`;
  return linhas as LinhaResposta[];
}

export async function apagarResposta(sessao: string) {
  const { sql, pronto } = conectar();
  await pronto;
  await sql`DELETE FROM respostas WHERE sessao = ${sessao}`;
}

export async function respostaExiste(sessao: string): Promise<boolean> {
  const { sql, pronto } = conectar();
  await pronto;
  const linhas = await sql`SELECT 1 FROM respostas WHERE sessao = ${sessao} LIMIT 1`;
  return linhas.length > 0;
}
