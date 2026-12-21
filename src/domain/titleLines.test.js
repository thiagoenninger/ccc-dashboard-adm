import { describe, expect, it } from "vitest";
import { paraLinhas, paraTexto, tituloCorrido } from "./titleLines";

describe("linhas de título", () => {
  it("Enter separa as linhas; linhas vazias saem", () => {
    expect(paraLinhas("Cubatão,\nentre a serra\n\ne o mar\n")).toEqual([
      "Cubatão,",
      "entre a serra",
      "e o mar",
    ]);
    expect(paraTexto(["a", "b"])).toBe("a\nb");
  });

  it("título corrido", () => {
    expect(tituloCorrido(["Cubatão,", "entre a serra", "e o mar"])).toBe(
      "Cubatão, entre a serra e o mar",
    );
  });
});
