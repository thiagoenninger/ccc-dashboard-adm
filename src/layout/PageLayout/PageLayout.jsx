import styles from "./PageLayout.module.css";

export function PageLayout({
  cabecalho,
  children,
  lateral,
  larguraLateral = "previa",
  largura = "lista",
  mainRef,
}) {
  const principal = (
    <main className={styles.principal} ref={mainRef}>
      {cabecalho}
      <div className={`${styles.conteudo} ${styles[largura]}`}>{children}</div>
    </main>
  );
  if (!lateral) return principal;
  return (
    <div className={`${styles.comLateral} ${styles[larguraLateral]}`}>
      {principal}
      {lateral}
    </div>
  );
}
