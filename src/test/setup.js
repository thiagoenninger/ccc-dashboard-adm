import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  // O rascunho guarda uma cópia na sessão do navegador: cada teste começa sem ela.
  sessionStorage.clear();
});
