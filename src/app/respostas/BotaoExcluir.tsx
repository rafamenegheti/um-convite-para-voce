"use client";

import { useFormStatus } from "react-dom";
import { excluirResposta } from "./acoes";

export function BotaoExcluir({ sessao, chave }: { sessao: string; chave: string }) {
  return (
    <form
      action={excluirResposta}
      onSubmit={(e) => {
        if (!window.confirm("Excluir essa resposta? Não dá pra desfazer.")) e.preventDefault();
      }}
      className="mt-3"
    >
      <input type="hidden" name="sessao" value={sessao} />
      <input type="hidden" name="chave" value={chave} />
      <Botao />
    </form>
  );
}

function Botao() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] font-bold text-white/70 active:scale-95 disabled:opacity-50"
    >
      {pending ? "excluindo…" : "🗑️ excluir"}
    </button>
  );
}
