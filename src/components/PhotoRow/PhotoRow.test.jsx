import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PhotoRow } from "./PhotoRow";

const foto = {
  thumb: "t.webp",
  title: "Turno da tarde na refinaria",
  year: "1971",
  credit: "Foto: José Almeida · Arquivo do Sindicato",
};

function montar(props = {}) {
  const fns = {
    onSelecionar: vi.fn(),
    onSubir: vi.fn(),
    onDescer: vi.fn(),
    onRemover: vi.fn(),
  };
  render(
    <ol>
      <PhotoRow posicao={3} total={6} foto={foto} {...fns} {...props} />
    </ol>,
  );
  return fns;
}

describe("PhotoRow", () => {
  it("mostra ordem com dois dígitos, ano, título e crédito", () => {
    montar();
    expect(screen.getByText("03")).toBeInTheDocument();
    expect(screen.getByText("1971")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Turno da tarde na refinaria" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/José Almeida/)).toBeInTheDocument();
  });

  it("setas com nome acessível chamam subir/descer sem selecionar", async () => {
    const fns = montar();
    await userEvent.click(
      screen.getByRole("button", {
        name: "Mover Turno da tarde na refinaria para cima",
      }),
    );
    await userEvent.click(
      screen.getByRole("button", {
        name: "Mover Turno da tarde na refinaria para baixo",
      }),
    );
    expect(fns.onSubir).toHaveBeenCalledOnce();
    expect(fns.onDescer).toHaveBeenCalledOnce();
    expect(fns.onSelecionar).not.toHaveBeenCalled();
  });

  it("nas pontas, a seta correspondente fica desabilitada", () => {
    montar({ posicao: 1, total: 1 });
    expect(screen.getByRole("button", { name: /para cima/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /para baixo/ })).toBeDisabled();
  });

  it("selecionar pelo título e marcar a selecionada", async () => {
    const fns = montar({ selecionada: true });
    await userEvent.click(
      screen.getByRole("button", { name: "Turno da tarde na refinaria" }),
    );
    expect(fns.onSelecionar).toHaveBeenCalledOnce();
    expect(screen.getByRole("listitem")).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("remover pode ser bloqueado (última foto)", () => {
    montar({ podeRemover: false });
    expect(
      screen.getByRole("button", {
        name: "Remover Turno da tarde na refinaria",
      }),
    ).toBeDisabled();
  });
});
