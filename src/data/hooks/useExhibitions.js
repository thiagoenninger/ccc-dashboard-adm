import { useMemo } from "react";
import { deriveStatus, STATUS } from "../../domain/status";
import { useAgora } from "./useAgora";
import { useAssinatura } from "./useAssinatura";
import { useRepositorios } from "./useRepositorios";

export function useExhibitions() {
  const { exhibitions, settings } = useRepositorios();
  const agora = useAgora();
  const { dados, carregando, erro } = useAssinatura(
    "exposicoes",
    exhibitions.subscribeAll,
  );

  const grupos = useMemo(() => {
    const lista = (dados ?? []).map((ex) => ({
      ...ex,
      status: deriveStatus(ex, agora, settings?.startTime),
    }));
    const por = (s) => lista.filter((ex) => ex.status === s);
    const porInicio = (a, b) =>
      (a.startDate || "9999").localeCompare(b.startDate || "9999");
    return {
      todas: lista,
      emCartaz: por(STATUS.EM_CARTAZ),
      programadas: [...por(STATUS.AGENDADA), ...por(STATUS.RASCUNHO)].sort(
        porInicio,
      ),
      encerradas: por(STATUS.ENCERRADA).sort((a, b) =>
        b.endDate.localeCompare(a.endDate),
      ),
    };
  }, [dados, agora, settings?.startTime]);

  return { ...grupos, carregando, erro };
}
