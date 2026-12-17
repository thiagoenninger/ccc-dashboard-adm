import { Navigate } from "react-router";
import { FolhaComponentes } from "./dev/FolhaComponentes";
import { FolhaTokens } from "./dev/FolhaTokens";
import { AppLayout } from "./layout/AppLayout/AppLayout";
import { ArchivePage } from "./pages/Archive/ArchivePage";
import { CurrentRedirect } from "./pages/Current/CurrentRedirect";
import { EditorPage } from "./pages/Editor/EditorPage";
import { LoginPage } from "./pages/Login/LoginPage";
import { RecoverPasswordPage } from "./pages/Login/RecoverPasswordPage";
import { MediaPage } from "./pages/Media/MediaPage";
import { NotFound } from "./pages/NotFound/NotFound";
import { RouteError } from "./pages/NotFound/RouteError";
import { PanelsPage } from "./pages/Panels/PanelsPage";
import { ScheduledPage } from "./pages/Scheduled/ScheduledPage";
import { RequireAuth } from "./session/RequireAuth";

/** Folhas de conferência, só em desenvolvimento. */
const rotasDev = import.meta.env.DEV
  ? [
      {
        path: "dev/tokens",
        element: <FolhaTokens />,
        handle: { titulo: "Tokens" },
      },
      {
        path: "dev/componentes",
        element: <FolhaComponentes />,
        handle: { titulo: "Componentes" },
      },
    ]
  : [];

/** Árvore de rotas (plano, seção 3.6). Usada pelo app e pelos testes. */
export function criarRotas() {
  return [
    { path: "/entrar", element: <LoginPage />, handle: { titulo: "Entrar" } },
    {
      path: "/recuperar-senha",
      element: <RecoverPasswordPage />,
      handle: { titulo: "Recuperar senha" },
    },
    {
      path: "/",
      element: (
        <RequireAuth>
          <AppLayout />
        </RequireAuth>
      ),
      errorElement: <RouteError />,
      children: [
        { index: true, element: <Navigate to="/em-cartaz" replace /> },
        {
          path: "em-cartaz",
          element: <CurrentRedirect />,
          handle: { titulo: "Em cartaz" },
        },
        {
          path: "exposicoes/:id/:aba",
          element: <EditorPage />,
          handle: { titulo: "Exposição" },
        },
        {
          path: "programadas",
          element: <ScheduledPage />,
          handle: { titulo: "Programadas" },
        },
        {
          path: "arquivo",
          element: <ArchivePage />,
          handle: { titulo: "Arquivo" },
        },
        {
          path: "biblioteca",
          element: <MediaPage />,
          handle: { titulo: "Biblioteca de mídia" },
        },
        {
          path: "paineis",
          element: <PanelsPage />,
          handle: { titulo: "Painéis" },
        },
        ...rotasDev,
        {
          path: "*",
          element: <NotFound />,
          handle: { titulo: "Página não encontrada" },
        },
      ],
    },
  ];
}
