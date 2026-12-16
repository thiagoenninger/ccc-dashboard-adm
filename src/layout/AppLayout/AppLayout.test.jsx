import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { AppLayout } from "./AppLayout";

describe("AppLayout", () => {
  it("mostra a barra lateral, a página e atualiza o título da aba", () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <AppLayout />,
          children: [
            {
              path: "arquivo",
              element: <p>conteúdo</p>,
              handle: { titulo: "Arquivo" },
            },
          ],
        },
      ],
      { initialEntries: ["/arquivo"] },
    );
    render(<RouterProvider router={router} />);
    expect(
      screen.getByRole("navigation", { name: "Seções" }),
    ).toBeInTheDocument();
    expect(screen.getByText("conteúdo")).toBeInTheDocument();
    expect(document.title).toBe("Arquivo · Espaço Expositivo · Administração");
    expect(
      screen.getByRole("link", { name: "Pular para o conteúdo" }),
    ).toHaveAttribute("href", "#conteudo");
  });
});
