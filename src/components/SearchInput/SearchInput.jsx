import styles from "./SearchInput.module.css";

export function SearchInput({ rotulo, value, onChange, placeholder }) {
  return (
    <input
      type="search"
      className={styles.busca}
      aria-label={rotulo}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
