"use server";

import { revalidatePath } from "next/cache";
import { apagarResposta } from "@/lib/db";

/** Exclui uma resposta (só com a senha certa). */
export async function excluirResposta(dados: FormData) {
  const chave = String(dados.get("chave") ?? "");
  const sessao = String(dados.get("sessao") ?? "");
  const certa = process.env.ADMIN_KEY?.trim();
  if (!certa || chave !== certa) throw new Error("senha inválida");
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(sessao)) throw new Error("resposta inválida");

  await apagarResposta(sessao);
  revalidatePath("/respostas");
}
