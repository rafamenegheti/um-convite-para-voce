import { ConviteCliente } from "@/components/convite/ConviteCliente";
import { filmesRecomendados } from "@/lib/tmdb";

export default async function Pagina() {
  const recomendados = await filmesRecomendados();
  return <ConviteCliente recomendados={recomendados} />;
}
