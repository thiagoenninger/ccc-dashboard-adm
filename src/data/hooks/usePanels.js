import { useMemo } from "react";
import { isOnline } from "../../domain/panelStatus";
import { useAgora } from "./useAgora";
import { useAssinatura } from "./useAssinatura";
import { useRepositorios } from "./useRepositorios";

export function usePanels() {
  const { panels } = useRepositorios();
  const agora = useAgora();
  const { dados, carregando, erro } = useAssinatura(
    "paineis",
    panels.subscribeAll,
  );
  const paineis = useMemo(
    () =>
      (dados ?? []).map((p) => ({
        ...p,
        online: isOnline(p.status?.lastSeenAt, agora),
      })),
    [dados, agora],
  );
  return {
    paineis,
    principal: paineis.find((p) => p.isPrimary) ?? paineis[0] ?? null,
    carregando,
    erro,
    agora,
  };
}
