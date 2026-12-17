import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeader } from "./SectionHeader";

describe("SectionHeader", () => {
  it("título de seção como h2 com texto lateral", () => {
    render(
      <SectionHeader
        titulo="6 fotografias"
        lado="Recomendado 4 a 8 · a ordem aqui é a ordem no painel"
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "6 fotografias" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Recomendado 4 a 8/)).toBeInTheDocument();
  });
});
