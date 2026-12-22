import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { DataProvider } from "../data/DataProvider";
import { createMemoryRepositories } from "../data/memory/createMemoryRepositories";
import { criarRotas } from "../router";
import { SessionProvider } from "../session/SessionProvider";

export function renderApp(
  rota = "/",
  { repositorios = createMemoryRepositories(), usuario } = {},
) {
  const router = createMemoryRouter(criarRotas(), { initialEntries: [rota] });
  const resultado = render(
    <DataProvider repositorios={repositorios}>
      <SessionProvider usuario={usuario}>
        <RouterProvider router={router} />
      </SessionProvider>
    </DataProvider>,
  );
  return { ...resultado, router, repositorios };
}

/** Renderiza um componente avulso com dados e sessão (sem rotas). */
export function renderComDados(
  ui,
  { repositorios = createMemoryRepositories(), usuario } = {},
) {
  const resultado = render(
    <DataProvider repositorios={repositorios}>
      <SessionProvider usuario={usuario}>{ui}</SessionProvider>
    </DataProvider>,
  );
  return { ...resultado, repositorios };
}
