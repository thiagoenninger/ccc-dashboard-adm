import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("abre no editor da exposição em cartaz (dados demonstrativos)", async () => {
    render(<App />);
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Cubatão, entre a serra e o mar",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Em cartaz/ })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });
});
