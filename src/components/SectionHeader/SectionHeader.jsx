import styles from "./SectionHeader.module.css";

export function SectionHeader({
  titulo,
  lado,
  as: Tag = "h2",
  fio = true,
  id,
}) {
  return (
    <div className={`${styles.cabecalho} ${fio ? styles.fio : ""}`}>
      <Tag className={styles.titulo} id={id}>
        {titulo}
      </Tag>
      {lado && <p className={styles.lado}>{lado}</p>}
    </div>
  );
}
