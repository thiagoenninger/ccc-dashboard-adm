import { useState } from "react";
import styles from "./Thumbnail.module.css";

export function Thumbnail({
  src,
  alt = "",
  largura,
  altura,
  proporcao,
  className = "",
  apagada = false,
  fundo = "claro",
}) {
  const [falhou, setFalhou] = useState(false);
  const estilo = { width: largura, height: altura, aspectRatio: proporcao };
  return (
    <span
      className={`${styles.moldura} ${styles[fundo]} ${className}`}
      style={estilo}
    >
      {src && !falhou && (
        <img
          className={`${styles.image} ${apagada ? styles.apagada : ""}`}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setFalhou(true)}
        />
      )}
    </span>
  );
}
