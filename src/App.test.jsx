import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renderiza o título-base", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", {
        name: "Espaço Expositivo — Administração",
      }),
    ).toBeInTheDocument();
  });
});
