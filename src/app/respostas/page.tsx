/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Suspense } from "react";
import { diaPorValor, textoComida } from "@/lib/config";
import { bancoConfigurado, listarRespostas } from "@/lib/db";
import { posterUrl } from "@/lib/tipos";
import { Atualizar } from "./Atualizar";
import { BotaoExcluir } from "./BotaoExcluir";

export const metadata: Metadata = { title: "Respostas 💌", robots: { index: false, follow: false } };

// Abra: /respostas?chave=SUA_ADMIN_KEY
export default function Pagina({ searchParams }: PageProps<"/respostas">) {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-[520px] px-5 pb-16 pt-10">
      <h1 className="titulo text-[40px]">Respostas <span className="emoji">💌</span></h1>
      <Suspense fallback={<p className="mt-6 text-white/60">carregando…</p>}>
        <Lista searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Lista({ searchParams }: { searchParams: PageProps<"/respostas">["searchParams"] }) {
  const { chave } = await searchParams;
  const certa = process.env.ADMIN_KEY?.trim();
  if (!certa) {
    return (
      <p className="vidro mt-6 rounded-2xl p-4 text-white/80">
        Falta configurar a senha: crie a variável <b>ADMIN_KEY</b> na Vercel e faça um Redeploy.
      </p>
    );
  }
  if (chave !== certa) return <Entrar errou={typeof chave === "string" && chave.length > 0} />;

  if (!bancoConfigurado()) {
    return (
      <p className="vidro mt-6 rounded-2xl p-4 text-white/80">
        O banco ainda não está configurado. Coloque a <b>DATABASE_URL</b> do Neon nas variáveis de ambiente.
      </p>
    );
  }

  const respostas = await listarRespostas();
  if (respostas.length === 0) {
    return <p className="mt-6 text-white/70">Nenhuma resposta ainda… 🤞🦄</p>;
  }

  const quando = (iso: string) =>
    new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

  return (
    <>
    <Atualizar />
    <ul className="mt-6 space-y-4">
      {respostas.map((r) => {
        const d = diaPorValor(r.dia);
        return (
          <li key={r.sessao} className="vidro flex gap-4 rounded-3xl p-4">
            {r.filme_poster ? (
              <img
                src={posterUrl(r.filme_poster, "w185")}
                alt=""
                className="h-[96px] w-[64px] shrink-0 rounded-xl object-cover"
              />
            ) : (
              <div className="grid h-[96px] w-[64px] shrink-0 place-items-center rounded-xl bg-white/10 text-3xl">
                {r.aceitou ? (r.atividade === "filme" ? "🍿" : "💬") : "💜"}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[18px] font-extrabold">{r.aceitou ? "💖 Aceitou!" : "💜 Disse que não"}</p>
              {r.aceitou && (
                <>
                  <p className="mt-1 text-white/85">
                    {r.atividade === "filme"
                      ? `🍿 ${r.filme_titulo ?? "?"}${r.filme_ano ? ` (${r.filme_ano})` : ""}`
                      : "💬 Só conversar"}
                  </p>
                  <p className="text-white/85">
                    📅 {d ? `${d.semana}, ${d.dia}/12` : r.dia} às {r.horario}
                  </p>
                  {r.comida && <p className="text-white/85">{textoComida(r.comida)}</p>}
                </>
              )}
              {r.recado && <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-[14px]">💌 {r.recado}</p>}
              <p className="mt-2 text-[12px] text-white/45">atualizado em {quando(r.atualizado_em)}</p>
              <BotaoExcluir sessao={r.sessao} chave={certa} />
            </div>
          </li>
        );
      })}
    </ul>
    </>
  );
}

function Entrar({ errou }: { errou: boolean }) {
  return (
    <form method="get" className="vidro mt-6 rounded-3xl p-5">
      <label className="block text-[13px] font-extrabold uppercase tracking-[0.14em] text-rosa-200/85" htmlFor="chave">
        🔒 senha (ADMIN_KEY)
      </label>
      <input
        id="chave"
        name="chave"
        type="password"
        autoComplete="current-password"
        required
        className="mt-3 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 text-[16px] font-bold text-white outline-none focus:border-rosa-300/70"
      />
      {errou && <p className="mt-2 text-[14px] font-bold text-rosa-200">senha errada 😅</p>}
      <button className="botao-magico mt-4 flex min-h-[52px] w-full items-center justify-center rounded-full text-[16px] font-extrabold text-white">
        Ver respostas 💌
      </button>
    </form>
  );
}
