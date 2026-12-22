import { deriveStatus } from "../../domain/status";
import { useAgora } from "./useAgora";
import { useAssinatura } from "./useAssinatura";
import { useRepositorios } from "./useRepositorios";

export function useExhibition(id) {
  const { exhibitions, settings } = useRepositorios();
  const agora = useAgora();
  const { dados, carregando, erro } = useAssinatura(
    `exposicao:${id}`,
    id ? (ok, falha) => exhibitions.subscribe(id, ok, falha) : null,
  );
  const exposicao = dados
    ? { ...dados, status: deriveStatus(dados, agora, settings?.startTime) }
    : dados;
  return { exposicao, carregando, erro };
}
