import { useExhibitions } from "../data/hooks/useExhibitions";
import { useMedia } from "../data/hooks/useMedia";
import { usePanels } from "../data/hooks/usePanels";
import { formatHora } from "../domain/format";
import { useSession } from "../session/useSession";
import { AppLayout } from "./AppLayout/AppLayout";

export function AppShell() {
  const { emCartaz, programadas, encerradas, carregando } = useExhibitions();
  const { midias, carregando: carregandoMidia } = useMedia();
  const { paineis, principal } = usePanels();
  const { usuario, sair } = useSession();

  const contagens =
    carregando || carregandoMidia
      ? {}
      : {
          emCartaz: emCartaz.length,
          programadas: programadas.length,
          arquivo: encerradas.length,
          biblioteca: midias.length,
          paineis: paineis.length,
        };
  const painel = principal && {
    rotulo: `Painel · ${principal.name.split(" · ")[0]}`,
    online: principal.online,
    detalhe: principal.online
      ? principal.status?.lastSyncAt
        ? `Sincronizado às ${formatHora(principal.status.lastSyncAt)}`
        : "Aguardando sincronização"
      : principal.status?.lastSeenAt
        ? `Sem sinal desde ${formatHora(principal.status.lastSeenAt)}`
        : "Nunca conectado",
  };

  return (
    <AppLayout
      barra={{
        contagens,
        painel,
        usuario: usuario && { nome: usuario.name },
        onSair: sair,
      }}
    />
  );
}
