import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { SidebarNav } from "./SidebarNav";

const montar = (props = {}, rota = "/programadas") =>
  render(
    <MemoryRouter initialEntries={[rota]}>
      <SidebarNav {...props} />
    </MemoryRouter>,
  );

describe("SidebarNav", () => {
  it("mostra a identidade e as cinco seções", () => {
    montar();
    expect(screen.getByText("Espaço Expositivo")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(5);
  });

  it("marca a seção atual com aria-current", () => {
    montar();
    expect(screen.getByRole("link", { name: /Programadas/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: /Arquivo/ })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("secaoAtiva marca a seção mesmo fora da rota dela", () => {
    montar({ secaoAtiva: "/em-cartaz" }, "/exposicoes/x/identificacao");
    expect(screen.getByRole("link", { name: /Em cartaz/ })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("anuncia a contagem com a unidade certa", () => {
    montar({ contagens: { arquivo: 8, emCartaz: 1 } });
    expect(
      screen.getByRole("link", { name: /Arquivo.*8 exposições/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Em cartaz.*1 exposição$/ }),
    ).toBeInTheDocument();
  });

  it("mostra o painel principal, o usuário e chama onSair", async () => {
    const onSair = vi.fn();
    montar({
      painel: {
        rotulo: "Painel · Sala 01",
        online: true,
        detalhe: "Sincronizado às 14:32",
      },
      usuario: { nome: "Ana Souza" },
      onSair,
    });
    expect(screen.getByText("Online")).toBeInTheDocument();
    expect(screen.getByText("Sincronizado às 14:32")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Sair" }));
    expect(onSair).toHaveBeenCalledOnce();
  });
});
