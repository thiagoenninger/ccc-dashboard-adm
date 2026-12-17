import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("mostra a frase", () => {
    render(<EmptyState>Nenhuma exposição encontrada.</EmptyState>);
    expect(screen.getByText("Nenhuma exposição encontrada.")).toHaveClass(
      "vazio",
    );
  });
});
