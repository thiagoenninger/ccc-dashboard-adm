import { FilePickButton } from "../FilePickButton/FilePickButton";
import styles from "./LogoSlot.module.css";

const ACEITA_LOGO = "image/png,image/svg+xml";

export function LogoSlot({
  src,
  alt = "",
  grupo,
  posicao,
  onEnviar,
  onRemover,
}) {
  const nome = `logo ${posicao} do grupo ${grupo || "sem nome"}`;
  return (
    <li className={styles.item}>
      <div className={`${styles.logo} ${src ? styles.comLogo : ""}`}>
        {src ? (
          <img src={src} alt={alt} className={styles.imagem} />
        ) : (
          <span aria-hidden="true">LOGO</span>
        )}
      </div>
      <div className={styles.acoes}>
        <FilePickButton
          aparencia="mini"
          accept={ACEITA_LOGO}
          onArquivos={([f]) => onEnviar(f)}
          rotuloAcessivel={`Enviar ${nome}`}
        >
          Enviar
        </FilePickButton>
        <button
          type="button"
          className={styles.remover}
          onClick={onRemover}
          aria-label={`Remover ${nome}`}
        >
          Remover
        </button>
      </div>
    </li>
  );
}
export function LogoAddButton({ grupo, onClick }) {
  return (
    <li>
      <button
        type="button"
        className={styles.adicionar}
        onClick={onClick}
        aria-label={`Adicionar logo ao grupo ${grupo || "sem nome"}`}
      >
        + Logo
      </button>
    </li>
  );
}
