import { Link, Navigate } from "react-router";
import { EmptyState } from "../../components/EmptyState/EmptyState";
import { LoadingState } from "../../components/LoadingState/LoadingState";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { useExhibitions } from "../../data/hooks/useExhibitions";
import { PageLayout } from "../../layout/PageLayout/PageLayout";
import { caminhoDaAba } from "../Editor/abas";

/** "Em cartaz" abre o editor da exposição que está no painel agora. */
export function CurrentRedirect() {
  const { emCartaz, carregando } = useExhibitions();
  if (emCartaz[0])
    return <Navigate to={caminhoDaAba(emCartaz[0].id)} replace />;
  return (
    <PageLayout
      cabecalho={
        <PageHeader sobretitulo="Exposição em cartaz" titulo="Em cartaz" />
      }
    >
      {carregando ? (
        <LoadingState />
      ) : (
        <EmptyState>
          Nenhuma exposição em cartaz agora. O painel continua mostrando a
          última exposição encerrada.{" "}
          <Link to="/programadas">Ver exposições programadas</Link>
        </EmptyState>
      )}
    </PageLayout>
  );
}
