import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FilePickButton } from "./FilePickButton";

describe("FilePickButton", () => {
  it("entrega os arquivos escolhidos", async () => {
    const onArquivos = vi.fn();
    render(
      <FilePickButton onArquivos={onArquivos} multiple aparencia="botao">
        Enviar arquivos
      </FilePickButton>,
    );
    const a = new File(["a"], "a.jpg", { type: "image/jpeg" });
    const b = new File(["b"], "b.jpg", { type: "image/jpeg" });
    await userEvent.upload(screen.getByLabelText("Enviar arquivos"), [a, b]);
    expect(onArquivos).toHaveBeenCalledWith([a, b]);
  });

  it("rótulo acessível próprio quando o texto visível é curto", () => {
    render(
      <FilePickButton
        onArquivos={() => {}}
        rotuloAcessivel="Substituir a imagem da Home"
      >
        Substituir
      </FilePickButton>,
    );
    expect(
      screen.getByLabelText("Substituir a imagem da Home"),
    ).toHaveAttribute("type", "file");
  });
});
