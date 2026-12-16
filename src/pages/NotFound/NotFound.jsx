import { Link } from "react-router";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { PageLayout } from "../../layout/PageLayout/PageLayout";

export function NotFound() {
  return (
    <PageLayout
      cabecalho={
        <PageHeader
          sobretitulo="Endereço inválido"
          titulo="Página não encontrada"
        />
      }
    >
      <p>
        <Link to="/em-cartaz">Voltar ao início</Link>
      </p>
    </PageLayout>
  );
}
