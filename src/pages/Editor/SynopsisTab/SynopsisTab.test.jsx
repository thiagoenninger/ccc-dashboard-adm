import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { toPublicationPayload } from "../../../domain/publication";
import { validateExhibition } from "../../../domain/validation";
import {
  MEDIA_BY_ID,
  rascunhoCompleto,
  SETTINGS,
} from "../../../test/fixtures";
import { SynopsisTab } from "./SynopsisTab";

const palavras = (n) => Array.from({ length: n }, (_, i) => `p${i}`).join(" ");

function Teste({ inicial = rascunhoCompleto(), mostrarErros }) {
  const [draft, setDraft] = useState(inicial);
  const set = (campo, valor) => setDraft((d) => ({ ...d, [campo]: valor }));
  return (
    <SynopsisTab
      draft={draft}
      set={set}
      issues={validateExhibition(draft, { mediaById: MEDIA_BY_ID })}
      mostrarErros={mostrarErros}
    />
  );
}

describe("SynopsisTab", () => {
  it("mostra os três campos com contadores e a dica", () => {
    render(<Teste />);
    expect(screen.getByLabelText("Título da seção")).toHaveValue(
      "Sobre a exposição",
    );
    expect(
      screen.getByLabelText("Frase de abertura"),
    ).toHaveAccessibleDescription("24 palavras · recomendado até 25");
    expect(
      screen.getByLabelText("Texto curatorial"),
    ).toHaveAccessibleDescription(
      /Aparece em duas colunas no painel, antes da galeria/,
    );
  });

  it.each([
    [24, false],
    [25, false],
    [26, true],
  ])("frase de abertura com %i palavras: fora da faixa = %s", (n, fora) => {
    render(<Teste inicial={rascunhoCompleto({ synopsisLead: palavras(n) })} />);
    const contador = screen.getByText(`${n} palavras · recomendado até 25`);
    expect(contador.className.includes("fora")).toBe(fora);
  });

  it.each([
    [59, true],
    [60, false],
    [120, false],
    [121, true],
  ])("texto curatorial com %i palavras: fora da faixa = %s", (n, fora) => {
    render(<Teste inicial={rascunhoCompleto({ synopsisBody: palavras(n) })} />);
    expect(
      screen
        .getByText(`${n} palavras · recomendado 60 a 120`)
        .className.includes("fora"),
    ).toBe(fora);
  });

  it("o contador acompanha a digitação", async () => {
    render(<Teste inicial={rascunhoCompleto({ synopsisLead: "" })} />);
    await userEvent.type(
      screen.getByLabelText("Frase de abertura"),
      "Uma frase curta",
    );
    expect(
      screen.getByText("3 palavras · recomendado até 25"),
    ).toBeInTheDocument();
  });

  it("campos obrigatórios vazios mostram erro depois de visitados", async () => {
    render(<Teste inicial={rascunhoCompleto({ synopsisLabel: "" })} />);
    await userEvent.click(screen.getByLabelText("Título da seção"));
    await userEvent.tab();
    expect(
      screen.getByLabelText("Título da seção"),
    ).toHaveAccessibleDescription("Preencha o título da seção.");
  });

  it("uma linha em branco separa os parágrafos no painel", () => {
    const { payload } = toPublicationPayload(
      rascunhoCompleto({
        synopsisBody: "Primeiro parágrafo.\n\nSegundo parágrafo.",
      }),
      { mediaById: MEDIA_BY_ID, settings: SETTINGS },
    );
    expect(payload.synopsisBody).toEqual([
      "Primeiro parágrafo.",
      "Segundo parágrafo.",
    ]);
  });
});
