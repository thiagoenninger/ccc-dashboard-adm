import { useAssinatura } from "./useAssinatura";
import { useRepositorios } from "./useRepositorios";

export function useHistory(exhibitionId) {
  const { publications } = useRepositorios();
  const { dados, carregando, erro } = useAssinatura(
    `historico:${exhibitionId}`,
    exhibitionId
      ? (ok, falha) => publications.subscribeHistory(exhibitionId, ok, falha)
      : null,
  );
  return { historico: dados ?? [], carregando, erro };
}
