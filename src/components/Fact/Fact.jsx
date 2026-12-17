import styles from "./Fact.module.css";

export function Fact({ rotulo, children }) {
  return (
    <div className={styles.fato}>
      <dt className={styles.rotulo}>{rotulo}</dt>
      <dd className={styles.valor}>{children}</dd>
    </div>
  );
}

export function FactGrid({ children }) {
  return <dl className={styles.grade}>{children}</dl>;
}
