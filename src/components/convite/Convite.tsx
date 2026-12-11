"use client";

import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { conferirRespostaNoServidor, enviarResposta, guardar, lerSalvo, temRespostaSalva } from "@/lib/sessao";
import type { Atividade as TipoAtividade, Filme, Resposta } from "@/lib/tipos";
import { Atividade } from "./Atividade";
import { Comida } from "./Comida";
import { Envelope } from "./Envelope";
import { EscolherFilme } from "./EscolherFilme";
import { Final } from "./Final";
import { Pergunta } from "./Pergunta";
import { Quando } from "./Quando";
import { Recusa } from "./Recusa";
import { Resumo } from "./Resumo";
import { Topo } from "./ui";

type Etapa = "envelope" | "pergunta" | "atividade" | "filme" | "quando" | "comida" | "resumo" | "final" | "recusa";

const COM_TOPO: Etapa[] = ["atividade", "filme", "quando", "comida", "resumo"];

// direção 1 = avançar, -1 = voltar, 0 = zoom (envelope → cartinha)
const TRANSICAO: Variants = {
  entra: (d: number) => (d === 0 ? { opacity: 0, scale: 0.9, y: 30 } : { opacity: 0, x: d * 72, scale: 0.97 }),
  centro: { opacity: 1, x: 0, y: 0, scale: 1, transition: { type: "spring", stiffness: 230, damping: 27 } },
  sai: (d: number) =>
    d === 0
      ? { opacity: 0, scale: 1.08, y: -20, transition: { duration: 0.32, ease: "easeIn" } }
      : { opacity: 0, x: d * -72, scale: 0.97, transition: { duration: 0.2, ease: "easeIn" } },
};

type EstadoHistorico = { convite?: Etapa; ci?: number } & Record<string, unknown>;

/** Antes de mostrar "encontro marcado", confere se a resposta ainda existe no banco. */
export default function ConviteConferido({ recomendados }: { recomendados: Filme[] }) {
  const [pronto, setPronto] = useState(() => !temRespostaSalva());
  useEffect(() => {
    if (pronto) return;
    let vivo = true;
    conferirRespostaNoServidor().finally(() => vivo && setPronto(true));
    return () => {
      vivo = false;
    };
  }, [pronto]);

  if (!pronto) {
    return (
      <div className="grid h-dvh place-items-center">
        <span className="animate-pulse text-[56px] drop-shadow-[0_0_24px_rgba(255,140,200,0.7)]">💌</span>
      </div>
    );
  }
  return <Convite recomendados={recomendados} />;
}

function Convite({ recomendados }: { recomendados: Filme[] }) {
  const [inicio] = useState(() => lerSalvo());
  const sessao = inicio.sessao;
  const enviadaAntes = inicio.enviada;
  const [etapaInicial] = useState<Etapa>(enviadaAntes ? (enviadaAntes.aceitou ? "final" : "recusa") : "envelope");

  const [etapa, setEtapa] = useState<Etapa>(etapaInicial);
  const [direcao, setDirecao] = useState(1);
  const [atividade, setAtividade] = useState<TipoAtividade | null>(enviadaAntes?.atividade ?? null);
  const [filme, setFilme] = useState<Filme | null>(enviadaAntes?.filme ?? null);
  const [dia, setDia] = useState<string | null>(enviadaAntes?.dia ?? null);
  const [horario, setHorario] = useState<string | null>(enviadaAntes?.horario ?? null);
  const [comida, setComida] = useState<string | null>(enviadaAntes?.comida ?? null);
  const [recado, setRecado] = useState(enviadaAntes?.aceitou ? (enviadaAntes.recado ?? "") : "");
  const [confirmada, setConfirmada] = useState(!!enviadaAntes?.aceitou);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [estadoRecusa, setEstadoRecusa] = useState<"enviando" | "ok" | "erro">("ok");

  // ── botão "voltar" do celular / navegador anda entre as telas ──
  const indice = useRef(0);
  useEffect(() => {
    const atual = (window.history.state ?? {}) as EstadoHistorico;
    window.history.replaceState({ ...atual, convite: etapaInicial, ci: 0 }, "");
    const aoVoltar = (e: PopStateEvent) => {
      const s = (e.state ?? {}) as EstadoHistorico;
      const i = typeof s.ci === "number" ? s.ci : 0;
      setDirecao(i < indice.current ? -1 : 1);
      indice.current = i;
      setEtapa(s.convite ?? etapaInicial);
    };
    window.addEventListener("popstate", aoVoltar);
    return () => window.removeEventListener("popstate", aoVoltar);
  }, [etapaInicial]);

  function ir(proxima: Etapa, dir = 1) {
    indice.current += 1;
    const atual = (window.history.state ?? {}) as EstadoHistorico;
    window.history.pushState({ ...atual, convite: proxima, ci: indice.current }, "");
    setDirecao(dir);
    setEtapa(proxima);
  }
  const voltar = () => window.history.back();

  // se faltar algum dado pra uma tela (ex: recarregou no meio), cai numa tela segura
  const temFilme = atividade !== "filme" || !!filme;
  const valida: Record<Etapa, boolean> = {
    envelope: true,
    pergunta: true,
    atividade: true,
    recusa: true,
    filme: atividade === "filme",
    quando: !!atividade && temFilme,
    comida: !!atividade && temFilme && !!dia && !!horario,
    resumo: !!atividade && temFilme && !!dia && !!horario && !!comida,
    final: confirmada && !!atividade && temFilme && !!dia && !!horario,
  };
  const visivel: Etapa = valida[etapa] ? etapa : "pergunta";

  // ── envio ──
  async function confirmar() {
    if (!atividade || !dia || !horario || (atividade === "filme" && !filme) || enviando) return;
    const filmeEnviado =
      atividade === "filme" && filme
        ? { id: filme.id, titulo: filme.titulo, ano: filme.ano, poster: filme.poster ?? null }
        : null;
    const dados: Resposta = {
      sessao,
      aceitou: true,
      atividade,
      filme: filmeEnviado,
      dia,
      horario,
      comida: comida ?? undefined,
      recado: recado.trim() || undefined,
    };
    setEnviando(true);
    setErro(null);
    try {
      await enviarResposta(dados);
      guardar({ sessao, enviada: { ...dados, filme: atividade === "filme" ? filme : null } });
      setConfirmada(true);
      ir("final");
    } catch {
      setErro("Ops! Não consegui enviar 😢 confere a internet e tenta de novo?");
    } finally {
      setEnviando(false);
    }
  }

  async function avisarRecusa(recadoRecusa?: string) {
    const dados: Resposta = { sessao, aceitou: false, recado: recadoRecusa };
    await enviarResposta(dados);
    guardar({ sessao, enviada: dados });
    setConfirmada(false);
  }

  function recusar() {
    ir("recusa");
    setEstadoRecusa("enviando");
    avisarRecusa().then(
      () => setEstadoRecusa("ok"),
      () => setEstadoRecusa("erro"),
    );
  }

  // ── telas ──
  const caminho: Etapa[] =
    atividade === "conversar" ? ["atividade", "quando", "comida", "resumo"] : ["atividade", "filme", "quando", "comida", "resumo"];
  const posicao = caminho.indexOf(visivel);
  const progresso = posicao < 0 ? 0 : (posicao + 1) / caminho.length;

  let tela: ReactNode = null;
  switch (visivel) {
    case "envelope":
      tela = <Envelope onAberto={() => ir("pergunta", 0)} />;
      break;
    case "pergunta":
      tela = <Pergunta onSim={() => ir("atividade")} onNao={recusar} />;
      break;
    case "atividade":
      tela = (
        <Atividade
          valor={atividade}
          onEscolher={(a) => {
            setAtividade(a);
            ir(a === "filme" ? "filme" : "quando");
          }}
        />
      );
      break;
    case "filme":
      tela = (
        <EscolherFilme recomendados={recomendados} filme={filme} onFilme={setFilme} onContinuar={() => ir("quando")} />
      );
      break;
    case "quando":
      tela = (
        <Quando dia={dia} horario={horario} onDia={setDia} onHorario={setHorario} onContinuar={() => ir("comida")} />
      );
      break;
    case "comida":
      tela = <Comida comida={comida} onComida={setComida} onContinuar={() => ir("resumo")} />;
      break;
    case "resumo":
      tela = (
        <Resumo
          atividade={atividade!}
          filme={atividade === "filme" ? filme : null}
          dia={dia!}
          horario={horario!}
          comida={comida}
          recado={recado}
          onRecado={setRecado}
          enviando={enviando}
          erro={erro}
          onConfirmar={confirmar}
        />
      );
      break;
    case "final":
      tela = (
        <Final
          atividade={atividade!}
          filme={atividade === "filme" ? filme : null}
          dia={dia!}
          horario={horario!}
          comida={comida}
          comemorarAoAbrir
          onMudar={() => ir("atividade")}
        />
      );
      break;
    case "recusa":
      tela = (
        <Recusa
          estado={estadoRecusa}
          onTentarDeNovo={() => {
            setEstadoRecusa("enviando");
            avisarRecusa().then(
              () => setEstadoRecusa("ok"),
              () => setEstadoRecusa("erro"),
            );
          }}
          onEnviarRecado={async (r) => {
            try {
              await avisarRecusa(r);
              setEstadoRecusa("ok");
              return true;
            } catch {
              return false;
            }
          }}
          onMudeiDeIdeia={() => ir("atividade")}
        />
      );
      break;
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative mx-auto h-dvh w-full max-w-[440px] overflow-hidden">
        <AnimatePresence>
          {COM_TOPO.includes(visivel) && (
            <motion.div
              key="topo"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-[#150b35] via-[#150b35]/80 to-transparent pb-3 [&>*]:pointer-events-auto"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              <Topo progresso={progresso} onVoltar={voltar} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait" custom={direcao} initial={false}>
          <motion.section
            key={visivel}
            custom={direcao}
            variants={TRANSICAO}
            initial="entra"
            animate="centro"
            exit="sai"
            className="absolute inset-0 flex flex-col"
          >
            {tela}
          </motion.section>
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
