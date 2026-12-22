import { Field } from "../../../components/Field/Field";
import { WordCount } from "../../../components/WordCount/WordCount";
import { countWords, RECOMENDACOES } from "../../../domain/words";
import { useErrosDaAba } from "../useErrosDaAba";
import styles from "./SynopsisTab.module.css";

export function SynopsisTab({ draft, set, issues, mostrarErros = false }) {
  const { erroDe, tocar } = useErrosDaAba(issues, "sinopse", mostrarErros);
  const ligar = (campo) => ({
    value: draft[campo] ?? "",
    onChange: (e) => set(campo, e.target.value),
    onBlur: tocar(campo),
  });

  return (
    <div className={styles.aba}>
      <Field
        rotulo="Título da seção"
        erro={erroDe("synopsisLabel")}
        className={styles.rotuloSecao}
      >
        {(a11y) => <input {...a11y} {...ligar("synopsisLabel")} />}
      </Field>
      <Field
        rotulo="Frase de abertura"
        variante="lead"
        erro={erroDe("synopsisLead")}
        contagem={
          <WordCount
            contagem={countWords(draft.synopsisLead)}
            {...RECOMENDACOES.synopsisLead}
          />
        }
      >
        {(a11y) => <textarea {...a11y} rows={3} {...ligar("synopsisLead")} />}
      </Field>
      <Field
        rotulo="Texto curatorial"
        variante="longo"
        erro={erroDe("synopsisBody")}
        ajuda="Aparece em duas colunas no painel, antes da galeria. Deixe uma linha em branco entre os parágrafos."
        contagem={
          <WordCount
            contagem={countWords(draft.synopsisBody)}
            {...RECOMENDACOES.synopsisBody}
          />
        }
      >
        {(a11y) => <textarea {...a11y} rows={8} {...ligar("synopsisBody")} />}
      </Field>
    </div>
  );
}
