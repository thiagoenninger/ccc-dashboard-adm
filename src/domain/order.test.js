import { describe, expect, it } from "vitest";
import { moveItem, novaChave, removeItem } from "./order";

describe("ordem", () => {
  it("move sem alterar a original e ignora movimentos inválidos", () => {
    const l = ["a", "b", "c"];
    expect(moveItem(l, 2, 0)).toEqual(["c", "a", "b"]);
    expect(moveItem(l, 0, -1)).toBe(l);
    expect(l).toEqual(["a", "b", "c"]);
  });

  it("remove e gera chaves únicas", () => {
    expect(removeItem(["a", "b", "c"], 1)).toEqual(["a", "c"]);
    expect(novaChave("foto")).not.toBe(novaChave("foto"));
    expect(novaChave("foto")).toMatch(/^foto-/);
  });
});
