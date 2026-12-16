import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
  it("tem um único h1 com o título e o sobretítulo neutro", () => {
    render(
      <PageHeader
        sobretitulo="Exposições"
        titulo="Programadas"
        descricao="Descrição"
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Programadas" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Exposições")).toHaveClass("sobretitulo");
    expect(screen.getByText("Exposições")).not.toHaveClass("estado");
  });

  it("usa accent no sobretítulo só quando indica estado", () => {
    render(
      <PageHeader
        sobretitulo="Exposição em cartaz · Sala 01"
        estado
        titulo="Título"
      />,
    );
    expect(screen.getByText("Exposição em cartaz · Sala 01")).toHaveClass(
      "estado",
    );
  });

  it("mostra ações e abas", () => {
    render(
      <PageHeader
        sobretitulo="A"
        titulo="B"
        acoes={<button type="button">Ação</button>}
      >
        <nav>abas</nav>
      </PageHeader>,
    );
    expect(screen.getByRole("button", { name: "Ação" })).toBeInTheDocument();
    expect(screen.getByRole("banner")).toHaveClass("comAbas");
  });
});
