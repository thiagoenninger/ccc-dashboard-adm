import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";
import { EmptyState } from "../../components/EmptyState/EmptyState";
import { LoadingState } from "../../components/LoadingState/LoadingState";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { Tabs } from "../../components/Tabs/Tabs";
import { AsidePanel } from "../../layout/AsidePanel/AsidePanel";
import { PageLayout } from "../../layout/PageLayout/PageLayout";
import { ABAS, caminhoDaAba } from "./abas";
import { EditorHeader } from "./EditorHeader/EditorHeader";
import { IdentificationTab } from "./IdentificationTab/IdentificationTab";
import { SynopsisTab } from "./SynopsisTab/SynopsisTab";
import { PublishControls } from "./PublishControls/PublishControls";
import { useExhibitionDraft } from "./useExhibitionDraft";
import styles from "./EditorPage.module.css";

function Editor({ id, aba }) {
  const editor = useExhibitionDraft(id);
  const { draft, exposicao, carregando, set, issues, salvarAgora } = editor;

  // Trocar de aba grava o que estiver pendente.
  useEffect(() => {
    salvarAgora();
  }, [aba, salvarAgora]);

  if (carregando) {
    return (
      <PageLayout
        cabecalho={<PageHeader sobretitulo="Exposição" titulo="Carregando…" />}
      >
        <LoadingState />
      </PageLayout>
    );
  }
  if (!exposicao) {
    return (
      <PageLayout
        cabecalho={
          <PageHeader
            sobretitulo="Exposição"
            titulo="Exposição não encontrada"
          />
        }
      >
        <EmptyState>
          Esta exposição não existe ou foi removida.{" "}
          <Link to="/programadas">Ver exposições programadas</Link>
        </EmptyState>
      </PageLayout>
    );
  }

  const itens = ABAS.map((a) => ({ ...a, para: caminhoDaAba(id, a.id) }));
  const cabecalho = (
    <EditorHeader
      draft={draft}
      status={exposicao.status}
      acoes={<PublishControls editor={editor} />}
    >
      <Tabs rotulo="Partes da exposição" itens={itens} espaco="largo" />
    </EditorHeader>
  );

  return (
    <PageLayout
      cabecalho={cabecalho}
      largura="formulario"
      lateral={
        <AsidePanel rotulo="Pré-visualização" centralizado>
          {null}
        </AsidePanel>
      }
    >
      <section
        aria-label={ABAS.find((a) => a.id === aba).rotulo}
        className={styles.aba}
      >
        {aba === "identificacao" && (
          <IdentificationTab draft={draft} set={set} issues={issues} />
        )}
        {aba === "sinopse" && (
          <SynopsisTab draft={draft} set={set} issues={issues} />
        )}
        {(aba === "galeria" || aba === "rodape") && (
          <EmptyState>
            Esta parte do editor chega nas próximas etapas.
          </EmptyState>
        )}
      </section>
    </PageLayout>
  );
}

/** Editor de exposição (telas 01 a 05), uma aba por rota. */
export function EditorPage() {
  const { id, aba } = useParams();
  if (!ABAS.some((a) => a.id === aba))
    return <Navigate to={caminhoDaAba(id)} replace />;
  return <Editor key={id} id={id} aba={aba} />;
}
