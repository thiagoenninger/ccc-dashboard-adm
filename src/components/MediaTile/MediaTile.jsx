import styles from "./MediaTile.module.css";

export function MediaTile({
  src,
  nome,
  tipo,
  selecionado = false,
  onSelecionar,
}) {
  return (
    <li className={styles.item}>
      <button
        type="button"
        className={`${styles.tile} ${selecionado ? styles.selecionado : ""}`}
        aria-pressed={selecionado}
        onClick={onSelecionar}
      >
        <span
          className={`${styles.imagem} ${tipo === "logo" ? styles.logo : ""}`}
        >
          {src ? (
            <img src={src} alt="" loading="lazy" decoding="async" />
          ) : (
            <span aria-hidden="true">LOGO</span>
          )}
        </span>
        <span className={styles.nome} title={nome}>
          {nome}
        </span>
      </button>
    </li>
  );
}
