import { describe, expect, it } from "vitest";
import { countWords, foraDoIntervalo } from "./words";

describe("palavras", () => {
  it.each([
    ["", 0],
    ["   ", 0],
    ["Setenta anos de imagens", 4],
    ["Fotografias 1950–2020 · Sala 01", 4],
    ["linha um\n\nlinha dois", 4],
  ])("countWords(%j) = %i", (t, n) => expect(countWords(t)).toBe(n));

  it("fora do intervalo", () => {
    expect(foraDoIntervalo(59, { min: 60, max: 120 })).toBe(true);
    expect(foraDoIntervalo(60, { min: 60, max: 120 })).toBe(false);
    expect(foraDoIntervalo(26, { max: 25 })).toBe(true);
  });
});
