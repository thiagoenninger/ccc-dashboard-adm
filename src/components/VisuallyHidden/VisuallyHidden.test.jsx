import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VisuallyHidden } from "./VisuallyHidden";

describe("VisuallyHidden", () => {
  it("mantém o texto acessível com a classe de ocultação", () => {
    render(<VisuallyHidden>só para leitor</VisuallyHidden>);
    expect(screen.getByText("só para leitor")).toHaveClass("oculto");
  });
});
