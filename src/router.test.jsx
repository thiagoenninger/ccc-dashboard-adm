import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderApp } from "./test/renderWithProviders";

const abrir = (rota) => renderApp(rota).router;

describe("rotas", () => {
  it("a raiz leva para Em cartaz", () => {
    const router = abrir("/");
    expect(router.state.location.pathname).toBe("/em-cartaz");
  });

  it.each([
    ["/programadas", "Programadas"],
    ["/arquivo", "Arquivo"],
    ["/biblioteca", "Biblioteca de mídia"],
    ["/paineis", "Painéis"],
  ])("%s abre a seção %s", (rota, titulo) => {
    abrir(rota);
    expect(
      screen.getByRole("heading", { level: 1, name: titulo }),
    ).toBeInTheDocument();
  });

  it("navega pela barra lateral", async () => {
    const router = abrir("/programadas");
    await userEvent.click(screen.getByRole("link", { name: /Arquivo/ }));
    expect(router.state.location.pathname).toBe("/arquivo");
    expect(screen.getByRole("link", { name: /Arquivo/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("a barra lateral mostra contagens, painel principal e usuário", async () => {
    abrir("/programadas");
    expect(
      await screen.findByRole("link", { name: /Programadas.*2 exposições/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Arquivo.*8 exposições/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Biblioteca de mídia.*19 arquivos/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Painéis.*2 painéis/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("Painel · Sala 01")).toBeInTheDocument();
    expect(screen.getByText("Online")).toBeInTheDocument();
    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
  });

  it("rota inexistente mostra página não encontrada", () => {
    abrir("/nao-existe");
    expect(
      screen.getByRole("heading", { name: "Página não encontrada" }),
    ).toBeInTheDocument();
  });

  it("login e recuperação de senha ficam fora do layout", () => {
    abrir("/entrar");
    expect(screen.getByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: "Seções" }),
    ).not.toBeInTheDocument();
  });
});
