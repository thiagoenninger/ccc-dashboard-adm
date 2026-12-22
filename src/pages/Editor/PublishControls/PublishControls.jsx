import { Status } from "../../../components/Status/Status";
import { formatDiaRelativo } from "../../../domain/format";
import styles from "./PublishControls.module.css";

export function PublishControls({ editor }) {
  const { exposicao, alterado, saveState, erroGravacao } = editor;
  let estado;
  if (saveState === "erro")
    estado = (
      <Status tom="warn">{erroGravacao ?? "Não foi possível salvar"}</Status>
    );
  else if (alterado)
    estado = (
      <Status tom="warn">
        {exposicao.lastPublicationId
          ? "Alterações não publicadas"
          : "Ainda não publicada"}
      </Status>
    );
  else
    estado = (
      <Status tom="muted">
        Publicado ·{" "}
        {formatDiaRelativo(exposicao.publishedAt).replace("Hoje, ", "")}
      </Status>
    );

  return (
    <div className={styles.controles} aria-live="polite">
      {estado}
    </div>
  );
}
