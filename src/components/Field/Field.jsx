import { useId } from "react";
import styles from "./Field.module.css";

export function Field({
  rotulo,
  ajuda,
  erro,
  contagem,
  variante = "padrao",
  rotuloVisivel = true,
  className = "",
  children,
}) {
  const id = useId();
  const idAjuda = `${id}-ajuda`;
  const idErro = `${id}-erro`;
  const idContagem = `${id}-contagem`;
  const descricao =
    [erro && idErro, ajuda && idAjuda, contagem && idContagem]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <div className={`${styles.campo} ${className}`}>
      <div className={`${styles.topo} ${rotuloVisivel ? "" : styles.oculto}`}>
        <label htmlFor={id} className={styles.rotulo}>
          {rotulo}
        </label>
        {contagem && <span id={idContagem}>{contagem}</span>}
      </div>
      {children({
        id,
        className: `${styles.controle} ${styles[variante]} ${erro ? styles.invalido : ""}`,
        "aria-describedby": descricao,
        "aria-invalid": erro ? true : undefined,
      })}
      {erro && (
        <p id={idErro} className={styles.erro}>
          {erro}
        </p>
      )}
      {ajuda && (
        <p id={idAjuda} className={styles.ajuda}>
          {ajuda}
        </p>
      )}
    </div>
  );
}
