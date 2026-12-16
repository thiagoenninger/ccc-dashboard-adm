import { Outlet, useMatches } from "react-router";
import { SidebarNav } from "../../components/SidebarNav/SidebarNav";
import styles from "./AppLayout.module.css";
import { useEffect } from "react";

const TITULO_BASE = "Espaço Expositivo · Administração";

function useTituloDaRota() {
  const matches = useMatches();
  const titulo = [...matches].reverse().find((m) => m.handle?.titulo)
    ?.handle.titulo;
  useEffect(() => {
    document.title = titulo ? `${titulo} · ${TITULO_BASE}` : TITULO_BASE;
  }, [titulo]);
}

export function AppLayout({ barra = {} }) {
  useTituloDaRota();
  return (
    <div className={styles.app}>
      <a href="#conteudo" className={styles.pular}>
        Pular para o conteúdo
      </a>
      <SidebarNav {...barra} />
      <div className={styles.pagina} id="conteudo" tabIndex={-1}>
        <Outlet />
      </div>
    </div>
  );
}
