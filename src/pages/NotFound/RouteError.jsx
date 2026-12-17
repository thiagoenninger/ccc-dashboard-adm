import { Link } from "react-router";
import styles from "./RouterError.module.css";

/** Erro inesperado ao abrir uma tela (errorElement das rotas). */
export function RouteError() {
  return (
    <main className={styles.erro}>
      <h1 className={styles.titulo}>Algo deu errado ao abrir esta tela.</h1>
      <p>Tente de novo. Se continuar, avise a coordenação.</p>
      <Link to="/em-cartaz">Voltar ao início</Link>
    </main>
  );
}
