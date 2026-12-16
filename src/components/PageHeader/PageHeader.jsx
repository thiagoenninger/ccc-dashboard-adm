import styles from "./PageHeader.module.css";

export function PageHeader({
  sobretitulo,
  estado = false,
  titulo,
  descricao,
  acoes,
  children,
}) {
  return (
    <header className={`${styles.cabecalho} ${children ? styles.comAbas : ""}`}>
      <div className={styles.linha}>
        <div className={styles.textos}>
          <p className={`${styles.sobretitulo} ${estado ? styles.estado : ""}`}>
            {sobretitulo}
          </p>
          <h1 className={styles.titulo}>{titulo}</h1>
          {descricao && <div className={styles.descricao}>{descricao}</div>}
        </div>
        {acoes && <div className={styles.acoes}>{acoes}</div>}
      </div>
      {children}
    </header>
  );
}
