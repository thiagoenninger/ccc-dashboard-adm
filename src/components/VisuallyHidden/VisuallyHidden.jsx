import styles from "./VisuallyHidden.module.css";

/** Texto só para tecnologias assistivas. */
export function VisuallyHidden({ as: Tag = "span", children, ...resto }) {
  return (
    <Tag className={styles.oculto} {...resto}>
      {children}
    </Tag>
  );
}
