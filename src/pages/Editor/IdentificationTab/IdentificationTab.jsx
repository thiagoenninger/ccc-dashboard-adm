import { useState } from "react";
import { Field } from "../../../components/Field/Field";
import { formatDataBR, parseDataBR } from "../../../domain/dates";
import { MAX_LINHAS, paraLinhas, paraTexto } from "../../../domain/titleLines";
import { useErrosDaAba } from "../useErrosDaAba";
import styles from "./IdentificationTab.module.css";

const mesmasLinhas = (a, b) => a.join("\n") === b.join("\n");

/** Área de texto em que cada Enter é uma linha do título no painel. */
function CampoTitulo({ rotulo, linhas, max, ajuda, erro, onChange, onBlur }) {
  const [texto, setTexto] = useState(() => paraTexto(linhas));
  const [recusado, setRecusado] = useState(false);
  // Mudança vinda de fora (descartar, outra aba): adota o valor do rascunho.
  if (!mesmasLinhas(paraLinhas(texto), linhas)) setTexto(paraTexto(linhas));

  function alterar(evento) {
    const novo = evento.target.value;
    if (novo.split("\n").length > max) {
      setRecusado(true);
      return;
    }
    setRecusado(false);
    setTexto(novo);
    onChange(paraLinhas(novo));
  }

  return (
    <Field
      rotulo={rotulo}
      ajuda={ajuda}
      erro={
        recusado
          ? `Até ${max} linhas: o painel não mostra mais que isso.`
          : erro
      }
    >
      {(a11y) => (
        <textarea
          {...a11y}
          rows={3}
          value={texto}
          onChange={alterar}
          onBlur={onBlur}
        />
      )}
    </Field>
  );
}

/** Data digitada como dd.mm.aaaa; o rascunho guarda AAAA-MM-DD. */
function CampoData({ rotulo, valor, erro, onChange, onBlur }) {
  const [texto, setTexto] = useState(() => formatDataBR(valor));
  const [invalida, setInvalida] = useState(false);
  const digitada = texto.trim() === "" ? "" : parseDataBR(texto);
  if (digitada !== null && digitada !== (valor ?? ""))
    setTexto(formatDataBR(valor));

  function alterar(evento) {
    const novo = evento.target.value;
    setTexto(novo);
    const iso = novo.trim() === "" ? "" : parseDataBR(novo);
    if (iso !== null) {
      setInvalida(false);
      onChange(iso);
    }
  }

  function sair() {
    setInvalida(digitada === null);
    onBlur();
  }

  return (
    <Field
      rotulo={rotulo}
      erro={
        invalida ? "Use o formato dd.mm.aaaa, por exemplo 14.03.2026." : erro
      }
    >
      {(a11y) => (
        <input
          {...a11y}
          className={`${a11y.className} ${styles.data}`}
          inputMode="numeric"
          placeholder="dd.mm.aaaa"
          autoComplete="off"
          value={texto}
          onChange={alterar}
          onBlur={sair}
        />
      )}
    </Field>
  );
}

/**
 * Aba Identificação (tela 01): títulos, subtítulo, curadoria, datas e sala.
 * As fotografias de abertura entram na Etapa D10.
 * @param {{ draft: object, set: (campo: string, valor: unknown) => void, issues: { errors: object[] }, mostrarErros?: boolean, children?: import('react').ReactNode }} props
 */
export function IdentificationTab({
  draft,
  set,
  issues,
  mostrarErros = false,
  children,
}) {
  const { erroDe, tocar } = useErrosDaAba(
    issues,
    "identificacao",
    mostrarErros,
  );

  const texto = (campo, rotulo) => (
    <Field rotulo={rotulo} erro={erroDe(campo)}>
      {(a11y) => (
        <input
          {...a11y}
          value={draft[campo] ?? ""}
          onChange={(e) => set(campo, e.target.value)}
          onBlur={tocar(campo)}
        />
      )}
    </Field>
  );

  return (
    <div className={styles.aba}>
      <div className={styles.grade}>
        <CampoTitulo
          rotulo="Título na Home"
          linhas={draft.titleLinesHome ?? []}
          max={MAX_LINHAS.titleLinesHome}
          ajuda="Enter quebra a linha no painel. Até 3 linhas."
          erro={erroDe("titleLinesHome")}
          onChange={(linhas) => set("titleLinesHome", linhas)}
          onBlur={tocar("titleLinesHome")}
        />
        <CampoTitulo
          rotulo="Título na tela de detalhes"
          linhas={draft.titleLinesHero ?? []}
          max={MAX_LINHAS.titleLinesHero}
          ajuda="Até 2 linhas."
          erro={erroDe("titleLinesHero")}
          onChange={(linhas) => set("titleLinesHero", linhas)}
          onBlur={tocar("titleLinesHero")}
        />
        {texto("subtitle", "Subtítulo")}
        {texto("curator", "Curadoria")}
        <div className={styles.datas}>
          <CampoData
            rotulo="Início"
            valor={draft.startDate}
            erro={erroDe("startDate")}
            onChange={(v) => set("startDate", v)}
            onBlur={tocar("startDate")}
          />
          <CampoData
            rotulo="Término"
            valor={draft.endDate}
            erro={erroDe("endDate")}
            onChange={(v) => set("endDate", v)}
            onBlur={tocar("endDate")}
          />
        </div>
        {texto("room", "Sala")}
      </div>
      {children}
    </div>
  );
}
