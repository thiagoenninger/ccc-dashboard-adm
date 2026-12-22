import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { createMemoryRepositories } from "../../data/memory/createMemoryRepositories";
import { renderApp } from "../../test/renderWithProviders";

const ID = "cubatao-entre-a-serra-e-o-mar";

describe("EditorPage", () => {
  it("/em-cartaz abre a exposição em cartaz na aba Identificação", async () => {
    const { router } = renderApp("/em-cartaz");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Cubatão, entre a serra e o mar",
      }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe(
      `/exposicoes/${ID}/identificacao`,
    );
    expect(
      screen.getByText("Exposição em cartaz · Sala 01"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /01 Identificação/ }),
    ).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: /^Em cartaz/ })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(screen.getByText(/^Publicado · /)).toBeInTheDocument();
  });

  it("sem exposição em cartaz mostra o estado vazio", async () => {
    const repositorios = createMemoryRepositories({
      seed: {
        settings: {},
        exhibitions: {},
        publications: {},
        media: {},
        panels: {},
      },
    });
    renderApp("/em-cartaz", { repositorios });
    expect(
      await screen.findByText(/Nenhuma exposição em cartaz agora/),
    ).toBeInTheDocument();
  });

  it("aba inexistente volta para Identificação; exposição inexistente avisa", async () => {
    const { router } = renderApp(`/exposicoes/${ID}/qualquer`);
    await waitFor(() =>
      expect(router.state.location.pathname).toBe(
        `/exposicoes/${ID}/identificacao`,
      ),
    );
    await router.navigate("/exposicoes/nao-existe/identificacao");
    expect(
      await screen.findByRole("heading", { name: "Exposição não encontrada" }),
    ).toBeInTheDocument();
  });

  it('editar marca "Alterações não publicadas" e trocar de aba grava e mantém os valores', async () => {
    const repositorios = createMemoryRepositories();
    const salvar = vi.spyOn(repositorios.exhibitions, "saveDraft");
    renderApp(`/exposicoes/${ID}/identificacao`, { repositorios });
    const subtitulo = await screen.findByLabelText("Subtítulo");
    await userEvent.clear(subtitulo);
    await userEvent.type(subtitulo, "Novo subtítulo");
    expect(screen.getByText("Alterações não publicadas")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("link", { name: /02 Sinopse/ }));
    await waitFor(() =>
      expect(salvar).toHaveBeenCalledWith(
        ID,
        { subtitle: "Novo subtítulo" },
        expect.anything(),
      ),
    );
    await userEvent.click(
      screen.getByRole("link", { name: /01 Identificação/ }),
    );
    expect(await screen.findByLabelText("Subtítulo")).toHaveValue(
      "Novo subtítulo",
    );
    expect(screen.getByText("Alterações não publicadas")).toBeInTheDocument();
  });

  it("o título do cabeçalho acompanha o rascunho", async () => {
    renderApp(`/exposicoes/${ID}/identificacao`);
    const titulo = await screen.findByLabelText("Título na Home");
    await userEvent.clear(titulo);
    await userEvent.type(titulo, "Outro{Enter}título");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Outro título",
    );
  });

  it("a aba Sinopse edita a frase de abertura com contador", async () => {
    renderApp(`/exposicoes/${ID}/sinopse`);
    const frase = await screen.findByLabelText("Frase de abertura");
    expect(frase).toHaveValue(
      "Setenta anos de imagens contam como uma cidade se formou entre a Serra do Mar, os manguezais e o maior polo industrial do país.",
    );
    await userEvent.clear(frase);
    await userEvent.type(frase, "Nova frase");
    expect(
      screen.getByText("2 palavras · recomendado até 25"),
    ).toBeInTheDocument();
    expect(screen.getByText("Alterações não publicadas")).toBeInTheDocument();
  });
});
