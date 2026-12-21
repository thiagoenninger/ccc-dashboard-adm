import { describe, expect, it } from "vitest";
import {
  formatBytes,
  formatDataHora,
  formatDiaRelativo,
  formatDimensoes,
  formatPeriodFull,
  formatPeriodLong,
  formatPeriodShort,
  plural,
} from "./format";

describe("formatação", () => {
  it("período longo (Home do painel), inclusive entre anos (PA-12)", () => {
    expect(formatPeriodLong("2026-03-14", "2026-06-28")).toBe(
      "14 mar — 28 jun 2026",
    );
    expect(formatPeriodLong("2026-12-01", "2027-02-15")).toBe(
      "01 dez 2026 — 15 fev 2027",
    );
    expect(formatPeriodLong("", "2026-01-01")).toBe("");
  });

  it("período curto e completo", () => {
    expect(formatPeriodShort("2026-03-14", "2026-06-28")).toBe(
      "14.03 — 28.06.2026",
    );
    expect(formatPeriodShort("2026-12-01", "2027-02-15")).toBe(
      "01.12.2026 — 15.02.2027",
    );
    expect(formatPeriodFull("2026-03-14", "2026-06-28")).toBe(
      "14.03.2026 — 28.06.2026",
    );
  });

  it("data e hora no fuso de Brasília", () => {
    const d = new Date("2026-12-02T17:32:00Z");
    expect(formatDataHora(d)).toBe("02.12.2026 · 14:32");
    expect(formatDiaRelativo(d, new Date("2026-12-02T20:00:00Z"))).toBe(
      "Hoje, 14:32",
    );
    expect(formatDiaRelativo(d, new Date("2026-12-05T20:00:00Z"))).toBe(
      "02.12.2026 · 14:32",
    );
  });

  it("tamanho, dimensões e plural", () => {
    expect(formatBytes(2_900_000)).toBe("2,9 MB");
    expect(formatBytes(850_000)).toBe("850 KB");
    expect(formatDimensoes(2400, 3000)).toBe("2400 × 3000 px");
    expect(formatDimensoes(null, null)).toBe("Vetor");
    expect(plural(1, "foto", "fotos")).toBe("1 foto");
    expect(plural(9, "foto", "fotos")).toBe("9 fotos");
  });
});
