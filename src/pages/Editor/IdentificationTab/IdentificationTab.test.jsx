import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { validateExhibition } from "../../../domain/validation";
import { MEDIA_BY_ID, rascunhoCompleto } from "../../../test/fixtures";
import { IdentificationTab } from "./IdentificationTab";

function Teste({ inicial = rascunhoCompleto(), mostrarErros }) {
  const [draft, setDraft] = useState(inicial);
  const set = (campo, valor) => setDraft((d) => ({ ...d, [campo]: valor }));
  return (
    <>
      <IdentificationTab
        draft={draft}
        set={set}
        issues={validateExhibition(draft, { mediaById: MEDIA_BY_ID })}
        mostrarErros={mostrarErros}
      />
      <output data-testid="draft">{JSON.stringify(draft)}</output>
    </>
  );
}
const draft = () => JSON.parse(screen.getByTestId("draft").textContent);

describe("IdentificationTab", () => {
  it("mostra os campos da tela 01 com os valores do rascunho", () => {
    render(<Teste />);
    expect(screen.getByLabelText("Título na Home")).toHaveValue(
      "Cubatão,\nentre a serra\ne o mar",
    );
    expect(screen.getByLabelText("Título na tela de detalhes")).toHaveValue(
      "Cubatão, entre\na serra e o mar",
    );
    expect(screen.getByLabelText("Subtítulo")).toHaveValue(
      "Fotografias 1950–2020",
    );
    expect(screen.getByLabelText("Início")).toHaveValue("14.03.2026");
    expect(screen.getByLabelText("Término")).toHaveValue("28.06.2026");
    expect(screen.getByLabelText("Sala")).toHaveValue("Sala 01");
    expect(
      screen.getByText("Enter quebra a linha no painel. Até 3 linhas."),
    ).toBeInTheDocument();
  });

  it("cada Enter vira uma linha do título", async () => {
    render(<Teste />);
    const campo = screen.getByLabelText("Título na tela de detalhes");
    await userEvent.clear(campo);
    await userEvent.type(campo, "Linha um{Enter}Linha dois");
    expect(draft().titleLinesHero).toEqual(["Linha um", "Linha dois"]);
  });

  it("recusa a 4ª linha do título na Home", async () => {
    render(<Teste />);
    const campo = screen.getByLabelText("Título na Home");
    await userEvent.type(campo, "{Enter}");
    expect(campo).toHaveValue("Cubatão,\nentre a serra\ne o mar");
    expect(draft().titleLinesHome).toEqual([
      "Cubatão,",
      "entre a serra",
      "e o mar",
    ]);
    expect(campo).toHaveAccessibleDescription(
      /Até 3 linhas: o painel não mostra mais que isso/,
    );
  });

  it("data no formato dd.mm.aaaa grava AAAA-MM-DD; formato inválido avisa ao sair", async () => {
    render(<Teste />);
    const inicio = screen.getByLabelText("Início");
    await userEvent.clear(inicio);
    await userEvent.type(inicio, "01.04.2026");
    expect(draft().startDate).toBe("2026-04-01");
    await userEvent.clear(inicio);
    await userEvent.type(inicio, "31.02.2026");
    await userEvent.tab();
    expect(inicio).toHaveAttribute("aria-invalid", "true");
    expect(inicio).toHaveAccessibleDescription(/Use o formato dd.mm.aaaa/);
  });

  it("término anterior ao início mostra o erro no campo", async () => {
    render(<Teste />);
    const termino = screen.getByLabelText("Término");
    await userEvent.clear(termino);
    await userEvent.type(termino, "01.01.2026");
    await userEvent.tab();
    expect(termino).toHaveAccessibleDescription(
      "O término precisa ser igual ou posterior ao início.",
    );
  });

  it("só mostra os erros dos campos tocados (ou de todos, ao tentar publicar)", async () => {
    const { unmount } = render(
      <Teste inicial={{ ...rascunhoCompleto(), subtitle: "", curator: "" }} />,
    );
    expect(screen.queryByText("Preencha o subtítulo.")).not.toBeInTheDocument();
    await userEvent.click(screen.getByLabelText("Subtítulo"));
    await userEvent.tab();
    expect(screen.getByText("Preencha o subtítulo.")).toBeInTheDocument();
    unmount();
    render(
      <Teste inicial={{ ...rascunhoCompleto(), room: "" }} mostrarErros />,
    );
    expect(screen.getByText("Preencha a sala.")).toBeInTheDocument();
  });
});
