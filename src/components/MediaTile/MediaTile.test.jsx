import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MediaTile } from "./MediaTile";

describe("MediaTile", () => {
  it("é um botão com o nome do arquivo e aria-pressed", async () => {
    const onSelecionar = vi.fn();
    render(
      <ul>
        <MediaTile
          src="t.webp"
          nome="refinaria-turno-1971.jpg"
          tipo="photo"
          selecionado
          onSelecionar={onSelecionar}
        />
      </ul>,
    );
    const tile = screen.getByRole("button", {
      name: "refinaria-turno-1971.jpg",
    });
    expect(tile).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(tile);
    expect(onSelecionar).toHaveBeenCalledOnce();
  });

  it("logo sem imagem mostra LOGO sobre fundo escuro", () => {
    render(
      <ul>
        <MediaTile nome="prefeitura.svg" tipo="logo" onSelecionar={() => {}} />
      </ul>,
    );
    expect(screen.getByText("LOGO").parentElement).toHaveClass("logo");
  });
});
