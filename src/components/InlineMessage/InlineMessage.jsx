import styles from "./InlineMessage.module.css";

export function InlineMessage({ tom = "info", acao, children }) {
  return (
    <div
      className={`${styles.mensagem} ${styles[tom]}`}
      role={tom === "erro" ? "alert" : "status"}
    >
      <p>{children}</p>
      {acao}
    </div>
  );
}
