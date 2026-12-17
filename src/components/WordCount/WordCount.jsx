import styles from "./WordCount.module.css";

function recomendacao(min, max) {
  if (min && max) return `recomendado ${min} a ${max}`;
  if (max) return `recomendado até ${max}`;
  return `recomendado a partir de ${min}`;
}

export function WordCount({ contagem, min = 0, max }) {
  const fora = contagem < min || (max !== undefined && contagem > max);
  return (
    <span className={`${styles.contador} ${fora ? styles.fora : ""}`}>
      {contagem} {contagem === 1 ? "palavra" : "palavras"} ·{" "}
      {recomendacao(min, max)}
    </span>
  );
}
