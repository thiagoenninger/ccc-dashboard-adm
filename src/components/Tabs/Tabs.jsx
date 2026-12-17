import { useRef } from "react";
import { NavLink } from "react-router";
import styles from "./Tabs.module.css";

function Conteudo({ item }) {
  return (
    <>
      {item.numero && <small className={styles.numero}>{item.numero}</small>}
      {item.numero && " "}
      {item.rotulo}
      {item.contagem !== undefined && " "}
      {item.contagem !== undefined && (
        <small className={styles.contagem}>{item.contagem}</small>
      )}
    </>
  );
}

export function Tabs({
  rotulo,
  itens,
  valor,
  onChange,
  espaco = "normal",
  idPainel,
}) {
  const refs = useRef([]);
  const classes = `${styles.abas} ${styles[espaco]}`;

  if (itens.every((i) => i.para)) {
    return (
      <nav aria-label={rotulo}>
        <ul className={classes}>
          {itens.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.para}
                replace
                className={({ isActive }) =>
                  `${styles.aba} ${isActive ? styles.ativa : ""}`
                }
              >
                <Conteudo item={item} />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  function teclado(evento, indice) {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
    let alvo;
    if (passo) alvo = (indice + passo + itens.length) % itens.length;
    if (evento.key === "Home") alvo = 0;
    if (evento.key === "End") alvo = itens.length - 1;
    if (alvo === undefined) return;
    evento.preventDefault();
    refs.current[alvo]?.focus();
    onChange?.(itens[alvo].id);
  }

  return (
    <div role="tablist" aria-label={rotulo} className={classes}>
      {itens.map((item, i) => {
        const ativa = item.id === valor;
        return (
          <button
            key={item.id}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`aba-${item.id}`}
            aria-selected={ativa}
            aria-controls={idPainel}
            tabIndex={ativa ? 0 : -1}
            className={`${styles.aba} ${ativa ? styles.ativa : ""}`}
            onClick={() => onChange?.(item.id)}
            onKeyDown={(e) => teclado(e, i)}
          >
            <Conteudo item={item} />
          </button>
        );
      })}
    </div>
  );
}
