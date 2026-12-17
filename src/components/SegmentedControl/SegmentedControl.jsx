import { useId } from "react";
import styles from "./SegmentedControl.module.css";

export function SegmentedControl({
  rotulo,
  opcoes,
  valor,
  onChange,
  disabled = false,
}) {
  const id = useId();
  return (
    <div className={styles.grupoExterno}>
      <p id={id} className={styles.rotulo}>
        {rotulo}
      </p>
      <div role="group" aria-labelledby={id} className={styles.grupo}>
        {opcoes.map((o) => (
          <button
            key={o.valor}
            type="button"
            className={styles.opcao}
            aria-pressed={o.valor === valor}
            disabled={disabled}
            onClick={() => onChange(o.valor)}
          >
            {o.rotulo}
          </button>
        ))}
      </div>
    </div>
  );
}
