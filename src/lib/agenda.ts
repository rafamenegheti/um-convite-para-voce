import { config, momento } from "./config";
import type { Atividade } from "./tipos";

export type Evento = {
  titulo: string;
  descricao: string;
  local: string;
  inicio: Date;
  fim: Date;
};

export function montarEvento(dados: {
  dia: string;
  horario: string;
  atividade: Atividade;
  filme?: string | null;
}): Evento {
  const inicio = momento(dados.dia, dados.horario);
  const minutos = dados.atividade === "filme" ? 150 : 120;
  const fim = new Date(inicio.getTime() + minutos * 60_000);
  const comQuem = config.nomeDele ? ` com ${config.nomeDele}` : "";

  const titulo =
    dados.atividade === "filme"
      ? `Encontro${comQuem} 💖 ${dados.filme ? `— ${dados.filme} 🍿` : "— cineminha 🍿"}`
      : `Encontro${comQuem} 💖 — conversa 💬`;

  const descricao = [
    dados.atividade === "filme"
      ? `Cineminha a distância: ${dados.filme ?? "filme surpresa"} 🍿 (tela compartilhada na salinha)`
      : "Conversa boa, sem hora pra acabar 💬",
    config.salinha.link ? `Entrar na salinha: ${config.salinha.link}` : null,
    "🦄✨",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    titulo,
    descricao,
    local: config.salinha.link || "Online 💻",
    inicio,
    fim,
  };
}

const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function linkGoogleAgenda(ev: Evento) {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.titulo,
    dates: `${utc(ev.inicio)}/${utc(ev.fim)}`,
    details: ev.descricao,
    location: ev.local,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

const escapar = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Quebra linhas longas (máx. 75 bytes) sem cortar emoji no meio. */
function dobrar(linha: string) {
  const enc = new TextEncoder();
  let saida = "";
  let atual = "";
  let bytes = 0;
  for (const ch of linha) {
    const b = enc.encode(ch).length;
    if (bytes + b > 73) {
      saida += `${atual}\r\n `;
      atual = "";
      bytes = 1;
    }
    atual += ch;
    bytes += b;
  }
  return saida + atual;
}

export function gerarICS(ev: Evento) {
  const linhas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//convite-encontro//PT-BR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${utc(ev.inicio)}-encontro@convite`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(ev.inicio)}`,
    `DTEND:${utc(ev.fim)}`,
    `SUMMARY:${escapar(ev.titulo)}`,
    `DESCRIPTION:${escapar(ev.descricao)}`,
    `LOCATION:${escapar(ev.local)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapar("Daqui a 30 min tem encontro! 💖")}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return linhas.map(dobrar).join("\r\n") + "\r\n";
}
