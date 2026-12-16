import styles from "./AsidePanel.module.css";

export function AsidePanel({ rotulo, children, centralizado = false }) {
  return (
    <aside
      className={`${styles.lateral} ${centralizado ? styles.centralizado : ""}`}
      aria-label={rotulo}
    >
      {children}
    </aside>
  );
}
