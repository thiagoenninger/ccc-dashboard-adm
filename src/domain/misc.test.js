import { describe, expect, it } from "vitest";
import { rascunhoCompleto } from "../test/fixtures";
import { collectMediaIds, derivedFields } from "./derived";
import { isOnline, panelStatusLabel } from "./panelStatus";
import { correspondeBusca, normalizarBusca } from "./search";
import { barraNoAno } from "./timeline";

describe("derivados, busca, calendário e painéis", () => {
  it("derivados do rascunho", () => {
    const d = derivedFields(rascunhoCompleto());
    expect(d.title).toBe("Cubatão, entre a serra e o mar");
    expect(d.mediaIds).toEqual([
      "home",
      "hero",
      "m1",
      "m2",
      "m3",
      "m4",
      "m5",
      "m6",
      "logo1",
    ]);
    expect(d.searchText).toBe("cubatao, entre a serra e o mar helena prado");
    expect(d.issues.errors).toBe(0);
    expect(
      collectMediaIds({
        photos: [{ mediaId: "a" }, { mediaId: "a" }],
        sponsors: [],
      }),
    ).toEqual(["a"]);
  });

  it("busca sem acentos e sem diferenciar maiúsculas", () => {
    expect(normalizarBusca("  Memória  Ferroviária ")).toBe(
      "memoria ferroviaria",
    );
    expect(correspondeBusca("memoria ferroviaria helena prado", "HELENA")).toBe(
      true,
    );
    expect(correspondeBusca("memoria ferroviaria", "vila")).toBe(false);
    expect(correspondeBusca("x", "")).toBe(true);
  });

  it("barra do calendário em % do ano, cortada nos limites", () => {
    const b = barraNoAno("2026-03-14", "2026-06-28", 2026);
    expect(b.inicio).toBeCloseTo((72 / 365) * 100, 5);
    expect(b.largura).toBeCloseTo((107 / 365) * 100, 5);
    expect(barraNoAno("2026-10-01", "2027-01-31", 2026).largura).toBeCloseTo(
      (92 / 365) * 100,
      5,
    );
    expect(barraNoAno("2025-01-01", "2025-02-01", 2026)).toBeNull();
  });

  it("painel online até 3 minutos sem sinal", () => {
    const agora = new Date("2026-12-02T17:35:00Z");
    expect(isOnline(new Date("2026-12-02T17:33:00Z"), agora)).toBe(true);
    expect(isOnline(new Date("2026-12-02T17:31:00Z"), agora)).toBe(false);
    expect(panelStatusLabel(new Date("2026-12-02T11:12:00Z"), agora)).toBe(
      "Offline desde 08:12",
    );
    expect(panelStatusLabel(null, agora)).toBe("Offline");
  });
});
