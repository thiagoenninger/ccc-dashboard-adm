import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Link } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { TextAction } from "./TextAction";

describe("TextAction", () => {
  it("é um botão de texto; principal fica sublinhada", async () => {
    const onClick = vi.fn();
    render(
      <TextAction principal onClick={onClick}>
        Baixar
      </TextAction>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Baixar" }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole("button")).toHaveClass("principal");
  });

  it("desabilitada mostra e liga a frase explicativa", () => {
    render(
      <TextAction
        disabled
        explicacao="Arquivos em uso não podem ser excluídos."
      >
        Excluir
      </TextAction>,
    );
    const botao = screen.getByRole("button", { name: "Excluir" });
    expect(botao).toBeDisabled();
    expect(botao).toHaveAccessibleDescription(
      "Arquivos em uso não podem ser excluídos.",
    );
  });

  it("pode ser um link do roteador", () => {
    render(
      <MemoryRouter>
        <TextAction as={Link} to="/exposicoes/a/identificacao" principal>
          Editar
        </TextAction>
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Editar" })).toHaveAttribute(
      "href",
      "/exposicoes/a/identificacao",
    );
  });
});
