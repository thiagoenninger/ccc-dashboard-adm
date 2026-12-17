import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WordCount } from "../WordCount/WordCount";
import { Field } from "./Field";

describe("Field", () => {
  it("liga rótulo, ajuda e contagem ao controle", () => {
    render(
      <Field
        rotulo="Frase de abertura"
        ajuda="Até 3 linhas."
        contagem={<WordCount contagem={3} max={25} />}
      >
        {(a11y) => <textarea {...a11y} defaultValue="uma frase curta" />}
      </Field>,
    );
    const campo = screen.getByLabelText("Frase de abertura");
    expect(campo).toHaveAccessibleDescription(
      "Até 3 linhas. 3 palavras · recomendado até 25",
    );
    expect(campo).toHaveClass("controle", "padrao");
  });

  it("erro marca aria-invalid e vem primeiro na descrição", () => {
    render(
      <Field
        rotulo="Início"
        erro="Use o formato 14.03.2026."
        ajuda="dd.mm.aaaa"
      >
        {(a11y) => <input {...a11y} defaultValue="14/03" />}
      </Field>,
    );
    const campo = screen.getByLabelText("Início");
    expect(campo).toHaveAttribute("aria-invalid", "true");
    expect(campo).toHaveAccessibleDescription(
      "Use o formato 14.03.2026. dd.mm.aaaa",
    );
  });

  it("variante inline pode esconder o rótulo só visualmente", () => {
    render(
      <Field rotulo="Nome do grupo" variante="inline" rotuloVisivel={false}>
        {(a11y) => <input {...a11y} defaultValue="Apoio" />}
      </Field>,
    );
    expect(screen.getByLabelText("Nome do grupo")).toHaveClass("inline");
  });
});
