import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("abre na seção Em cartaz", async () => {
    render(<App />);
    expect(
      await screen.findByRole("heading", { level: 1, name: "Em cartaz" }),
    ).toBeInTheDocument();
  });
});
