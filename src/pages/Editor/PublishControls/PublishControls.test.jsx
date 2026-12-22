import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PublishControls } from "./PublishControls";

const editor = (extra = {}) => ({
  exposicao: {
    lastPublicationId: "p1",
    publishedAt: new Date("2026-12-02T17:32:00Z"),
  },
  alterado: false,
  saveState: "salvo",
  ...extra,
});

describe("PublishControls (estado)", () => {
  it("publicado: hora da última publicação", () => {
    render(<PublishControls editor={editor()} />);
    expect(screen.getByText(/^Publicado · /)).toHaveTextContent(
      "Publicado · 02.12.2026 · 14:32",
    );
  });

  it("com alterações", () => {
    render(<PublishControls editor={editor({ alterado: true })} />);
    expect(screen.getByText("Alterações não publicadas")).toBeInTheDocument();
  });

  it("nunca publicada", () => {
    render(
      <PublishControls
        editor={editor({
          alterado: true,
          exposicao: { lastPublicationId: null },
        })}
      />,
    );
    expect(screen.getByText("Ainda não publicada")).toBeInTheDocument();
  });

  it("falha ao gravar", () => {
    render(
      <PublishControls
        editor={editor({
          saveState: "erro",
          erroGravacao: "Sem conexão. Verifique a internet e tente de novo.",
        })}
      />,
    );
    expect(screen.getByText(/Sem conexão/)).toBeInTheDocument();
  });
});
