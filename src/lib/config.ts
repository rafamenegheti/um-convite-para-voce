// ✏️  PERSONALIZE AQUI — tudo que aparece no convite sai deste arquivo.

export const config = {
  /** Nome dela (aparece na cartinha). Deixe "" para não usar nome. */
  nomeDela: "Naely",

  /** Seu nome (assinatura da cartinha). */
  nomeDele: "Rafael",

  /**
   * A salinha onde vocês vão se encontrar (Discord, Meet, etc).
   * Aparece como botão "Entrar na salinha" quando ela aceita.
   * Dica: no Discord, crie um convite que "nunca expira".
   */
  salinha: {
    link: "https://salinha.live/?c=J5K3LG#g=bagg3wdu83s2", // ex: "https://discord.gg/SEU-CONVITE"
    nome: "Salinha",
  },

  /** Fuso de vocês. Brasília = -03:00 (sem horário de verão). */
  fuso: "-03:00",

  /** Os dias que ela pode escolher. */
  dias: [
    { valor: "2026-12-11", semana: "Sexta", curto: "SEX", dia: "11", mes: "dez" },
    { valor: "2026-12-12", semana: "Sábado", curto: "SÁB", dia: "12", mes: "dez" },
    { valor: "2026-12-13", semana: "Domingo", curto: "DOM", dia: "13", mes: "dez" },
  ],

  /** Os horários sugeridos (ela também pode digitar outro). */
  horarios: [
    { titulo: "à tarde", emoji: "☀️", opcoes: ["14:00", "15:00", "16:00", "17:00"] },
    { titulo: "no fim da tarde", emoji: "🌇", opcoes: ["18:00", "19:00", "20:00"] },
    { titulo: "à noite", emoji: "🌙", opcoes: ["21:00", "22:00", "23:00"] },
  ],
} as const;

export type Dia = (typeof config.dias)[number];

export const diaPorValor = (valor: string | null | undefined): Dia | undefined =>
  config.dias.find((d) => d.valor === valor);

export const HORARIO_VALIDO = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Momento exato (com fuso) de um dia + horário. */
export const momento = (dia: string, horario: string) =>
  new Date(`${dia}T${horario}:00${config.fuso}`);

/** true se esse horário já passou (com 10 min de folga). */
export const jaPassou = (dia: string, horario: string, agora = Date.now()) =>
  momento(dia, horario).getTime() < agora + 10 * 60 * 1000;

/** Opções de comida (ela também pode escrever outra ou "decidir na hora"). */
export const COMIDAS = [
  { emoji: "🍕", nome: "Pizza" },
  { emoji: "🍔", nome: "Hambúrguer" },
  { emoji: "🍣", nome: "Sushi" },
  { emoji: "🍝", nome: "Massa" },
  { emoji: "🌭", nome: "Cachorro-quente" },
  { emoji: "🥟", nome: "Pastel" },
  { emoji: "🍿", nome: "Pipoca" },
  { emoji: "🍫", nome: "Docinhos" },
] as const;

export const DECIDIR_NA_HORA = "Decidir na hora";

/** Texto curto da comida pra mostrar no ingresso, na tela final e no aviso. */
export const textoComida = (c: string) => (c === DECIDIR_NA_HORA ? "🍽️ comida: decide na hora" : `🍽️ ${c}`);
