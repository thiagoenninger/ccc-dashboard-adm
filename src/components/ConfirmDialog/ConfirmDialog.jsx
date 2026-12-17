import { useEffect, useRef } from "react";
import { Button } from "../Button/Button";
import { TextAction } from "../TextAction/TextAction";
import styles from "./ConfirmDialog.module.css";

export function ConfirmDialog({
  aberto,
  titulo,
  mensagem,
  confirmar,
  onConfirmar,
  onCancelar,
}) {
  const ref = useRef(null);
  const cancelarRef = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) {
      if (typeof dialogo.showModal === "function") dialogo.showModal();
      else dialogo.setAttribute("open", "");
      cancelarRef.current?.focus();
    }
    if (!aberto && dialogo.open) {
      if (typeof dialogo.close === "function") dialogo.close();
      else dialogo.removeAttribute("open");
    }
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      className={styles.dialogo}
      aria-labelledby="confirmacao-titulo"
      aria-describedby="confirmacao-mensagem"
      onCancel={(e) => {
        e.preventDefault();
        onCancelar();
      }}
    >
      {aberto && (
        <>
          <h2 id="confirmacao-titulo" className={styles.titulo}>
            {titulo}
          </h2>
          <p id="confirmacao-mensagem" className={styles.mensagem}>
            {mensagem}
          </p>
          <div className={styles.acoes}>
            <TextAction tamanho="body" ref={cancelarRef} onClick={onCancelar}>
              Cancelar
            </TextAction>
            <Button onClick={onConfirmar}>{confirmar}</Button>
          </div>
        </>
      )}
    </dialog>
  );
}
