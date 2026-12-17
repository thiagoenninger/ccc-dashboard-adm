import styles from "./TimelineBar.module.css";

const ROTULO = {
  "em-cartaz": "Em cartaz",
  agendada: "Agendada",
  rascunho: "Rascunho",
};

export function TimelineBar({ estado, inicio, largura }) {
  return (
    <span
      className={`${styles.barra} ${styles[estado]}`}
      style={{ left: `${inicio}%`, width: `${largura}%` }}
    >
      {ROTULO[estado]}
    </span>
  );
}
