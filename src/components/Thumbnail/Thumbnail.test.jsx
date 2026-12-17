import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Thumbnail } from "./Thumbnail";

describe("Thumbnail", () => {
  it("mostra a imagem com alt e tamanho", () => {
    const { container } = render(
      <Thumbnail src="a.webp" alt="Foto" largura={56} altura={70} />,
    );
    expect(screen.getByAltText("Foto")).toHaveAttribute("src", "a.webp");
    expect(container.firstChild).toHaveStyle({ width: "56px", height: "70px" });
  });

  it("se a imagem falhar, remove a imagem e mantém o espaço", () => {
    const { container } = render(
      <Thumbnail src="x.webp" alt="Foto" largura={56} altura={70} />,
    );
    fireEvent.error(screen.getByAltText("Foto"));
    expect(screen.queryByAltText("Foto")).not.toBeInTheDocument();
    expect(container.firstChild).toHaveStyle({ width: "56px" });
  });
});
