import { Link, NavLink } from "react-router";
import styles from "./SidebarNav.module.css";

const SECOES = [
  {
    para: "/em-cartaz",
    rotulo: "Em cartaz",
    chave: "emCartaz",
    unidade: ["exposição", "exposições"],
  },
  {
    para: "/programadas",
    rotulo: "Programadas",
    chave: "programadas",
    unidade: ["exposição", "exposições"],
  },
  {
    para: "/arquivo",
    rotulo: "Arquivo",
    chave: "arquivo",
    unidade: ["exposição", "exposições"],
  },
  {
    para: "/biblioteca",
    rotulo: "Biblioteca de mídia",
    chave: "biblioteca",
    unidade: ["arquivo", "arquivos"],
  },
  {
    para: "/paineis",
    rotulo: "Painéis",
    chave: "paineis",
    unidade: ["painel", "painéis"],
  },
];

export function SidebarNav({
  contagens = {},
  painel = null,
  usuario = null,
  onSair,
  secaoAtiva,
}) {
  return (
    <aside className={styles.barra}>
      <div className={styles.topo}>
        <div className={styles.identidade}>
          <p className={styles.instituicao}>Centro Cultural de Cubatão</p>
          <p className={styles.nome}>Espaço Expositivo</p>
          <p className={styles.area}>Administração</p>
        </div>
        <nav aria-label="Seções">
          <ul className={styles.menu}>
            {SECOES.map(({ para, rotulo, chave, unidade }) => {
              const n = contagens[chave];
              const conteudo = (
                <>
                  <span>{rotulo}</span>
                  {n !== undefined && (
                    <small className={styles.contagem}>
                      <span aria-hidden="true">{n}</span>
                      <span className={styles.oculto}>
                        , {n} {n === 1 ? unidade[0] : unidade[1]}
                      </span>
                    </small>
                  )}
                </>
              );
              return (
                <li key={para}>
                  {secaoAtiva === para ? (
                    <Link
                      to={para}
                      aria-current="true"
                      className={`${styles.item} ${styles.atual}`}
                    >
                      {conteudo}
                    </Link>
                  ) : (
                    <NavLink
                      to={para}
                      className={({ isActive }) =>
                        `${styles.item} ${isActive ? styles.atual : ""}`
                      }
                    >
                      {conteudo}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className={styles.rodape}>
        {painel && (
          <div className={styles.painel}>
            <p className={styles.instituicao}>{painel.rotulo}</p>
            <p
              className={`${styles.status} ${painel.online ? "" : styles.offline}`}
            >
              {painel.online ? "Online" : "Offline"}
            </p>
            <p className={styles.detalhe}>{painel.detalhe}</p>
          </div>
        )}
        {usuario && (
          <div className={styles.usuario}>
            <span>{usuario.nome}</span>
            <button type="button" className={styles.sair} onClick={onSair}>
              Sair
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
