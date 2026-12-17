import styles from "./EmptyState.module.css";

export function EmptyState({ children }) {
  return <p className={styles.vazio}>{children}</p>;
}
