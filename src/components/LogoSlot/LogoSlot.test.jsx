import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LogoAddButton, LogoSlot } from "./LogoSlot";

describe("LogoSlot", () => {
  it("vazio mostra LOGO; Enviar entrega o arquivo; Remover chama onRemover", async () => {
    const onEnviar = vi.fn();
    const onRemover = vi.fn();
    render(
      <ul>
        <LogoSlot
          grupo="Apoio"
          posicao={1}
          onEnviar={onEnviar}
          onRemover={onRemover}
        />
      </ul>,
    );
    expect(screen.getByText("LOGO")).toBeInTheDocument();
    const f = new File(["<svg/>"], "pref.svg", { type: "image/svg+xml" });
    await userEvent.upload(
      screen.getByLabelText("Enviar logo 1 do grupo Apoio"),
      f,
    );
    expect(onEnviar).toHaveBeenCalledWith(f);
    await userEvent.click(
      screen.getByRole("button", { name: "Remover logo 1 do grupo Apoio" }),
    );
    expect(onRemover).toHaveBeenCalledOnce();
  });

  it("com logo, mostra a imagem sobre fundo escuro", () => {
    render(
      <ul>
        <LogoSlot
          src="l.svg"
          alt="Prefeitura"
          grupo="Realização"
          posicao={1}
          onEnviar={() => {}}
          onRemover={() => {}}
        />
      </ul>,
    );
    expect(screen.getByAltText("Prefeitura").parentElement).toHaveClass(
      "comLogo",
    );
  });

  it("+ Logo tem nome acessível com o grupo", async () => {
    const onClick = vi.fn();
    render(
      <ul>
        <LogoAddButton grupo="Apoio" onClick={onClick} />
      </ul>,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Adicionar logo ao grupo Apoio" }),
    );
    expect(onClick).toHaveBeenCalledOnce();
  });
});
