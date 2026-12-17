import { useId } from "react";
import styles from "./TextAction.module.css";

export function TextAction({
  as: Tag = "button",
  principal = false,
  tamanho = "small",
  explicacao,
  disabled,
  className = "",
  children,
  ...resto
}) {
  const id = useId();
  const classes = `${styles.acao} ${styles[tamanho]} ${principal ? styles.principal : ""} ${className}`;
  const props =
    Tag === "button"
      ? { type: "button", disabled }
      : { "aria-disabled": disabled || undefined };
  const elemento = (
    <Tag
      className={classes}
      {...props}
      aria-describedby={disabled && explicacao ? id : undefined}
      {...resto}
    >
      {children}
    </Tag>
  );
  if (!explicacao) return elemento;
  return (
    <>
      {elemento}
      {disabled && (
        <p id={id} className={styles.explicacao}>
          {explicacao}
        </p>
      )}
    </>
  );
}
