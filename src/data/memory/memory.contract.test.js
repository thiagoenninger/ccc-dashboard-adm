import { repositoryContract } from "../../test/contracts/repositoryContract";
import { MEDIA_BY_ID, SETTINGS } from "../../test/fixtures";
import { createMemoryRepositories } from "./createMemoryRepositories";

const AGORA = new Date("2026-12-15T15:00:00Z");

repositoryContract("memória", () =>
  createMemoryRepositories({
    agora: () => AGORA,
    painelMs: 0,
    criarUrl: () => "blob:teste",
    seed: {
      settings: SETTINGS,
      exhibitions: {},
      publications: {},
      media: structuredClone(MEDIA_BY_ID),
      panels: {
        "EE-SALA01": {
          id: "EE-SALA01",
          name: "Sala 01",
          isPrimary: true,
          idleSeconds: 90,
          hours: { start: "09:00", end: "18:00" },
          status: { lastSeenAt: AGORA },
          lastCommand: null,
        },
      },
    },
  }),
);
