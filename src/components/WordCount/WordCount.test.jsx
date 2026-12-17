import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WordCount } from "./WordCount";

describe("WordCount", () => {
  it("dentro da recomendação fica neutro", () => {
    render(<WordCount contagem={24} max={25} />);
    expect(
      screen.getByText("24 palavras · recomendado até 25"),
    ).not.toHaveClass("fora");
  });

  it.each([
    [59, false],
    [60, true],
    [120, true],
    [121, false],
  ])("%i palavras em 60–120: dentro = %s", (n, dentro) => {
    render(<WordCount contagem={n} min={60} max={120} />);
    const el = screen.getByText(`${n} palavras · recomendado 60 a 120`);
    expect(el.classList.contains("fora")).toBe(!dentro);
  });

  it("singular", () => {
    render(<WordCount contagem={1} max={25} />);
    expect(
      screen.getByText("1 palavra · recomendado até 25"),
    ).toBeInTheDocument();
  });
});
