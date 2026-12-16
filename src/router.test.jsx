import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { criarRotas } from "./router";

function abrir(rota) {
  const router = createMemoryRouter(criarRotas(), { initialEntries: [rota] });
  render(<RouterProvider router={router} />);
  return router;
}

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
