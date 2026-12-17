import styles from "./Status.module.css";

export function Status({ tom = "ink", as: Tag = "p", children, ...resto }) {
  return (
    <Tag className={`${styles.status} ${styles[tom]}`} {...resto}>
      {children}
    </Tag>
  );
}
