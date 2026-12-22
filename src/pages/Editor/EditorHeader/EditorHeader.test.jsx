import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { rascunhoCompleto } from "../../../test/fixtures";
import { EditorHeader } from "./EditorHeader";

describe("EditorHeader", () => {
  it("mostra estado e sala, título corrido e período com curadoria", () => {
    render(<EditorHeader draft={rascunhoCompleto()} status="em-cartaz" />);
    expect(
      screen.getByText("Exposição em cartaz · Sala 01"),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Cubatão, entre a serra e o mar",
    );
    expect(
      screen.getByText("14.03.2026 — 28.06.2026 · Curadoria Helena Prado"),
    ).toBeInTheDocument();
  });

  it("rascunho sem título nem datas", () => {
    render(
      <EditorHeader
        draft={{ titleLinesHome: [], room: "Sala 01" }}
        status="rascunho"
      />,
    );
    expect(screen.getByText("Rascunho · Sala 01")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Sem título",
    );
  });
});
