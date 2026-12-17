import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("é um botão nativo que chama onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Publicar no painel</Button>);
    await userEvent.click(
      screen.getByRole("button", { name: "Publicar no painel" }),
    );
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("desabilitado de verdade (não só visual)", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Publicar no painel
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("ocupado troca o rótulo e marca aria-busy", () => {
    render(
      <Button ocupado rotuloOcupado="Publicando…">
        Publicar no painel
      </Button>,
    );
    const botao = screen.getByRole("button", { name: "Publicando…" });
    expect(botao).toHaveAttribute("aria-busy", "true");
    expect(botao).toBeDisabled();
  });
});
