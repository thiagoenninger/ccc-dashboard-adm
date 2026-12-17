import { useState } from "react";
import styles from "./UploadArea.module.css";

export function UploadArea({
  onArquivos,
  accept = "image/*",
  multiple = true,
  children,
}) {
  const [sobre, setSobre] = useState(false);

  return (
    <label
      className={`${styles.area} ${sobre ? styles.sobre : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setSobre(true);
      }}
      onDragLeave={() => setSobre(false)}
      onDrop={(e) => {
        e.preventDefault();
        setSobre(false);
        const arquivos = [...(e.dataTransfer?.files ?? [])];
        if (arquivos.length) onArquivos(arquivos);
      }}
    >
      <input
        type="file"
        className={styles.entrada}
        accept={accept}
        multiple={multiple}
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
