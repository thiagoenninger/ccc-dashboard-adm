import { Thumbnail } from "../Thumbnail/Thumbnail";
import styles from "./PhotoRow.module.css";

const dois = (n) => String(n).padStart(2, "0");

export function PhotoRow({
  posicao,
  total,
  foto,
  selecionada = false,
  onSelecionar,
  onSubir,
  onDescer,
  onRemover,
  podeRemover = true,
}) {
  const titulo = foto.title || "Sem título";
  return (
    <li
      className={`${styles.linha} ${selecionada ? styles.selecionada : ""}`}
      aria-current={selecionada || undefined}
      onClick={onSelecionar}
    >
      <span className={styles.numero}>{dois(posicao)}</span>
      <Thumbnail
        src={foto.thumb}
        largura={56}
        altura={70}
        apagada={!selecionada}
      />
      <span className={styles.ano}>{foto.year}</span>
      <span className={styles.textos}>
        <button
          type="button"
          className={styles.titulo}
          onClick={(e) => (e.stopPropagation(), onSelecionar())}
        >
          {titulo}
        </button>
        <span className={styles.credito} title={foto.credit}>
          {foto.credit}
        </span>
      </span>
      <span className={styles.acoes} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.seta}
          onClick={onSubir}
          disabled={posicao === 1}
          aria-label={`Mover ${titulo} para cima`}
        >
          ↑
        </button>
        <button
          type="button"
          className={styles.seta}
          onClick={onDescer}
          disabled={posicao === total}
          aria-label={`Mover ${titulo} para baixo`}
        >
          ↓
        </button>
        <button
          type="button"
          className={styles.remover}
          onClick={onRemover}
          disabled={!podeRemover}
          aria-label={`Remover ${titulo}`}
        >
          Remover
        </button>
      </span>
    </li>
  );
}
