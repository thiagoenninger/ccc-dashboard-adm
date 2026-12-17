import { useEffect, useState } from "react";
import styles from "./LoadingState.module.css";

export function LoadingState({ atraso = 300, children = "Carregando…" }) {
  const [visivel, setVisivel] = useState(atraso === 0);
  useEffect(() => {
    if (atraso === 0) return undefined;
    const t = setTimeout(() => setVisivel(true), atraso);
    return () => clearTimeout(t);
  }, [atraso]);
  return (
    <p className={styles.carregando} role="status" aria-live="polite">
      {visivel ? children : null}
    </p>
  );
}
