import { useMemo } from "react";
import { useAssinatura } from "./useAssinatura";
import { useRepositorios } from "./useRepositorios";

export function useMedia() {
  const { media } = useRepositorios();
  const { dados, carregando, erro } = useAssinatura(
    "midia",
    media.subscribeAll,
  );
  const midias = useMemo(() => dados ?? [], [dados]);
  const porId = useMemo(
    () => Object.fromEntries(midias.map((m) => [m.id, m])),
    [midias],
  );
  return { midias, porId, carregando, erro };
}

export function useMediaUsage(mediaId) {
  const { media } = useRepositorios();
  const { dados, carregando } = useAssinatura(
    `usos:${mediaId}`,
    mediaId ? (ok, falha) => media.subscribeUsage(mediaId, ok, falha) : null,
  );
  return { usos: dados ?? [], carregando };
}
