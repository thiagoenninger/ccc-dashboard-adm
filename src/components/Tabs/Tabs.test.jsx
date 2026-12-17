import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { Tabs } from "./Tabs";

const anos = [
  { id: "todas", rotulo: "Todas" },
  { id: "2025", rotulo: "2025" },
  { id: "2024", rotulo: "2024" },
];

function Controlado() {
  const [valor, setValor] = useState("todas");
  return <Tabs rotulo="Ano" itens={anos} valor={valor} onChange={setValor} />;
}

describe("Tabs", () => {
  it("abas de conteúdo: aria-selected e setas do teclado", async () => {
    render(<Controlado />);
    const [todas, a2025] = screen.getAllByRole("tab");
    expect(todas).toHaveAttribute("aria-selected", "true");
    todas.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(a2025).toHaveAttribute("aria-selected", "true");
    expect(a2025).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "2024" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("com contador e número", () => {
    render(
      <Tabs
        rotulo="Tipo"
        itens={[{ id: "todos", rotulo: "Todos", contagem: 19 }]}
        valor="todos"
      />,
    );
    expect(screen.getByRole("tab", { name: "Todos 19" })).toBeInTheDocument();
  });

  it("abas de rota: links com aria-current na atual", () => {
    render(
      <MemoryRouter initialEntries={["/exposicoes/a/sinopse"]}>
        <Tabs
          rotulo="Etapas"
          itens={[
            {
              id: "identificacao",
              rotulo: "Identificação",
              numero: "01",
              para: "/exposicoes/a/identificacao",
            },
            {
              id: "sinopse",
              rotulo: "Sinopse",
              numero: "02",
              para: "/exposicoes/a/sinopse",
            },
          ]}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "02 Sinopse" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByRole("link", { name: "01 Identificação" }),
    ).not.toHaveAttribute("aria-current");
  });
});
