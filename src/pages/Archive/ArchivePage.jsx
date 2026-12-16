import { PageHeader } from "../../components/PageHeader/PageHeader";
import { PageLayout } from "../../layout/PageLayout/PageLayout";

export function ArchivePage() {
  return (
    <PageLayout
      cabecalho={<PageHeader sobretitulo="Exposições" titulo="Arquivo" />}
    >
      {null}
    </PageLayout>
  );
}
