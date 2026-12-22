import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { DataProvider } from "./data/DataProvider";
import { criarRotas } from "./router";
import { SessionProvider } from "./session/SessionProvider";

const router = createBrowserRouter(criarRotas());

export default function App() {
  return (
    <DataProvider>
      <SessionProvider>
        <RouterProvider router={router} />
      </SessionProvider>
    </DataProvider>
  );
}
