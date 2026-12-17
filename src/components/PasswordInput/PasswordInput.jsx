import { useState } from "react";
import styles from "./PasswordInput.module.css";

export function PasswordInput({ id, className, value, onChange, ...resto }) {
  const [visivel, setVisivel] = useState(false);
  return (
    <div className={styles.envolve}>
      <input
        id={id}
        className={`${className} ${styles.entrada}`}
        type={visivel ? "text" : "password"}
        autoComplete="current-password"
        value={value}
        onChange={onChange}
        {...resto}
      />
      <button
        type="button"
        className={styles.alternar}
        aria-controls={id}
        aria-pressed={visivel}
        onClick={() => setVisivel((v) => !v)}
      >
        {visivel ? "Ocultar" : "Mostrar"}{" "}
        <span className={styles.oculto}>senha</span>
      </button>
    </div>
  );
}
