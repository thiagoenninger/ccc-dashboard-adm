import { PageHeader } from "../../components/PageHeader/PageHeader";
import { PageLayout } from "../../layout/PageLayout/PageLayout";

export function CurrentRedirect() {
  return (
    <PageLayout
      cabecalho={
        <PageHeader sobretitulo="Exposição em cartaz" titulo="Em cartaz" />
      }
    >
      {null}
    </PageLayout>
  );
}
