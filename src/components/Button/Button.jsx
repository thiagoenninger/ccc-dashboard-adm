import styles from "./Button.module.css";

export function Button({
  children,
  ocupado = false,
  rotuloOcupado,
  disabled,
  type = "button",
  className = "",
  ...resto
}) {
  return (
    <button
      type={type}
      className={`${styles.botao} ${className}`}
      disabled={disabled || ocupado}
      aria-busy={ocupado || undefined}
      {...resto}
    >
      {ocupado && rotuloOcupado ? rotuloOcupado : children}
    </button>
  );
}
