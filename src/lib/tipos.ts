export type Filme = {
  /** id no TMDB (null quando ela digitou um nome que não estava na busca) */
  id: number | null;
  titulo: string;
  tituloOriginal?: string;
  ano?: string;
  /** caminho do pôster no TMDB, ex: "/abc.jpg" */
  poster?: string | null;
  /** caminho da imagem de fundo no TMDB */
  fundo?: string | null;
  /** frase fofa (só nos recomendados) */
  frase?: string;
  emoji?: string;
};

export type Atividade = "conversar" | "filme";

export type Resposta = {
  sessao: string;
  aceitou: boolean;
  atividade?: Atividade;
  filme?: Filme | null;
  dia?: string;
  horario?: string;
  /** o que ela vai comer (ou "Decidir na hora") */
  comida?: string;
  recado?: string;
};

export const posterUrl = (caminho: string, tamanho: "w185" | "w342" | "w500" | "w780" = "w342") =>
  `https://image.tmdb.org/t/p/${tamanho}${caminho}`;
