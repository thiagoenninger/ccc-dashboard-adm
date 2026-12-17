import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { UploadArea } from "./UploadArea";

describe("UploadArea", () => {
  it("abre o seletor e entrega vários arquivos", async () => {
    const onArquivos = vi.fn();
    render(
      <UploadArea onArquivos={onArquivos}>+ Adicionar fotografias</UploadArea>,
    );
    const f = [
      new File(["a"], "a.jpg", { type: "image/jpeg" }),
      new File(["b"], "b.jpg", { type: "image/jpeg" }),
    ];
    await userEvent.upload(screen.getByLabelText("+ Adicionar fotografias"), f);
    expect(onArquivos).toHaveBeenCalledWith(f);
  });

  it("aceita soltar arquivos", () => {
    const onArquivos = vi.fn();
    render(
      <UploadArea onArquivos={onArquivos}>+ Adicionar fotografias</UploadArea>,
    );
    const f = new File(["a"], "a.jpg", { type: "image/jpeg" });
    fireEvent.drop(screen.getByText("+ Adicionar fotografias"), {
      dataTransfer: { files: [f] },
    });
    expect(onArquivos).toHaveBeenCalledWith([f]);
  });
});
