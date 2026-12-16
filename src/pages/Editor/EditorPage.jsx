import { useParams } from "react-router";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { PageLayout } from "../../layout/PageLayout/PageLayout";

export function EditorPage() {
  const { id } = useParams();
  return (
    <PageLayout cabecalho={<PageHeader sobretitulo="Exposição" titulo={id} />}>
      {null}
    </PageLayout>
  );
}
