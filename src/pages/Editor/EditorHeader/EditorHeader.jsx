import { PageHeader } from "../../../components/PageHeader/PageHeader";
import { formatPeriodFull } from "../../../domain/format";
import { statusEyebrow, STATUS } from "../../../domain/status";
import { tituloCorrido } from "../../../domain/titleLines";
import styles from "./EditorHeader.module.css";

export function EditorHeader({ draft, status, acoes, children }) {
  const periodo = formatPeriodFull(draft.startDate, draft.endDate);
  const meta = [periodo, draft.curator && `Curadoria ${draft.curator}`]
    .filter(Boolean)
    .join(" · ");
  return (
    <PageHeader
      sobretitulo={statusEyebrow(status, draft.room)}
      estado={status === STATUS.EM_CARTAZ}
      titulo={
        tituloCorrido(draft.titleLinesHome) || (
          <span className={styles.semTitulo}>Sem título</span>
        )
      }
      descricao={meta || undefined}
      acoes={acoes}
    >
      {children}
    </PageHeader>
  );
}
