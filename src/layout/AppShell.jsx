import { useMatch } from "react-router";
import { useExhibitions } from "../data/hooks/useExhibitions";
import { useMedia } from "../data/hooks/useMedia";
import { usePanels } from "../data/hooks/usePanels";
import { formatHora } from "../domain/format";
import { useSession } from "../session/useSession";
import { AppLayout } from "./AppLayout/AppLayout";

/** Liga os dados (contagens, painel principal, usuário) à estrutura das telas internas. */
export function AppShell() {
  const { todas, emCartaz, programadas, encerradas, carregando } =
    useExhibitions();
  const noEditor = useMatch("/exposicoes/:id/*");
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

  // O editor pertence à seção da exposição: em cartaz, programadas ou arquivo.
  const statusNoEditor =
    noEditor && todas.find((e) => e.id === noEditor.params.id)?.status;
  const secaoAtiva = {
    "em-cartaz": "/em-cartaz",
    agendada: "/programadas",
    rascunho: "/programadas",
    encerrada: "/arquivo",
  }[statusNoEditor];

  return (
    <AppLayout
      barra={{
        contagens,
        painel,
        usuario: usuario && { nome: usuario.name },
        onSair: sair,
        secaoAtiva,
      }}
    />
  );
}
