import styles from "./FilePickButton.module.css";

export function FilePickButton({
  onArquivos,
  accept = "image/*",
  multiple = false,
  aparencia = "acao",
  rotuloAcessivel,
  disabled = false,
  children,
}) {
  return (
    <label
      className={`${styles.rotulo} ${styles[aparencia]} ${disabled ? styles.desabilitado : ""}`}
    >
      <input
        type="file"
        className={styles.entrada}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-label={rotuloAcessivel}
        onChange={(e) => {
          const arquivos = [...(e.target.files ?? [])];
          e.target.value = "";
          if (arquivos.length) onArquivos(arquivos);
        }}
      />
      {children}
    </label>
  );
}
