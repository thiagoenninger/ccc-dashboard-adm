import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ConfirmDialog } from "./ConfirmDialog";

describe("ConfirmDialog", () => {
  it("fechado não mostra conteúdo", () => {
    render(
      <ConfirmDialog
        aberto={false}
        titulo="Descartar"
        mensagem="m"
        confirmar="Descartar"
        onConfirmar={() => {}}
        onCancelar={() => {}}
      />,
    );
    expect(screen.queryByText("m")).not.toBeInTheDocument();
  });

  it("aberto: foco em Cancelar, confirma e cancela", async () => {
    const onConfirmar = vi.fn();
    const onCancelar = vi.fn();
    render(
      <ConfirmDialog
        aberto
        titulo="Descartar alterações"
        mensagem="Voltar à versão publicada em 02.12.2026 · 14:32?"
        confirmar="Descartar"
        onConfirmar={onConfirmar}
        onCancelar={onCancelar}
      />,
    );
    const dialogo = screen.getByRole("dialog", { hidden: true });
    expect(dialogo).toHaveAccessibleName("Descartar alterações");
    expect(
      screen.getByRole("button", { name: "Cancelar", hidden: true }),
    ).toHaveFocus();
    await userEvent.click(
      screen.getByRole("button", { name: "Descartar", hidden: true }),
    );
    expect(onConfirmar).toHaveBeenCalledOnce();
    await userEvent.click(
      screen.getByRole("button", { name: "Cancelar", hidden: true }),
    );
    expect(onCancelar).toHaveBeenCalledOnce();
  });
});
