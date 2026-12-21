import { describe, expect, it } from "vitest";
import {
  dataValida,
  fimDaExposicao,
  formatDataBR,
  hojeISO,
  inicioDaExposicao,
  parseDataBR,
  sobrepoe,
} from "./dates";

describe("datas", () => {
  it.each([
    ["14.03.2026", "2026-03-14"],
    ["29.02.2028", "2028-02-29"],
    ["31.04.2026", null],
    ["14/03/2026", null],
    ["", null],
  ])("parseDataBR(%s) = %s", (texto, iso) => {
    expect(parseDataBR(texto)).toBe(iso);
  });

  it("formatDataBR e dataValida", () => {
    expect(formatDataBR("2026-03-14")).toBe("14.03.2026");
    expect(formatDataBR("")).toBe("");
    expect(dataValida("2026-3-1")).toBe(false);
  });

  it("a exposição entra às 08:00 de Brasília e sai no fim do dia de término", () => {
    expect(inicioDaExposicao("2026-06-29", "08:00").toISOString()).toBe(
      "2026-06-29T11:00:00.000Z",
    );
    expect(fimDaExposicao("2026-06-28").toISOString()).toBe(
      "2026-06-29T02:59:59.999Z",
    );
    expect(inicioDaExposicao("")).toBeNull();
  });

  it("hoje no fuso do Centro Cultural (23:30 em Brasília ainda é o mesmo dia)", () => {
    expect(hojeISO(new Date("2026-12-15T02:30:00Z"))).toBe("2026-12-14");
  });

  it("sobreposição de intervalos, inclusive no mesmo dia", () => {
    const a = { startDate: "2026-03-14", endDate: "2026-06-28" };
    expect(
      sobrepoe(a, { startDate: "2026-06-28", endDate: "2026-07-10" }),
    ).toBe(true);
    expect(
      sobrepoe(a, { startDate: "2026-06-29", endDate: "2026-09-20" }),
    ).toBe(false);
    expect(sobrepoe(a, { startDate: "", endDate: "" })).toBe(false);
  });
});
