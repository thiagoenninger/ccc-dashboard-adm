import { describe, expect, it } from "vitest";
import { deriveStatus, statusEyebrow, statusLabel } from "./status";

const ex = (extra) => ({
  startDate: "2026-06-29",
  endDate: "2026-09-20",
  lastPublicationId: "p1",
  ...extra,
});
const em = (iso) => new Date(iso);

describe("status derivado das datas (PA-22)", () => {
  it("nunca publicada é rascunho", () => {
    expect(
      deriveStatus(ex({ lastPublicationId: null }), em("2026-07-01T12:00:00Z")),
    ).toBe("rascunho");
  });

  it("publicada com início futuro é agendada; entra às 08:00 do dia de início", () => {
    expect(deriveStatus(ex(), em("2026-06-29T10:59:00Z"))).toBe("agendada");
    expect(deriveStatus(ex(), em("2026-06-29T11:00:00Z"))).toBe("em-cartaz");
  });

  it("depois do último dia é encerrada", () => {
    expect(deriveStatus(ex(), em("2026-09-21T02:59:00Z"))).toBe("em-cartaz");
    expect(deriveStatus(ex(), em("2026-09-21T03:00:00Z"))).toBe("encerrada");
  });

  it("rótulos e sobretítulo do editor", () => {
    expect(statusLabel("agendada")).toBe("Agendada");
    expect(statusEyebrow("em-cartaz", "Sala 01")).toBe(
      "Exposição em cartaz · Sala 01",
    );
    expect(statusEyebrow("rascunho", "Sala 01")).toBe("Rascunho · Sala 01");
  });
});
