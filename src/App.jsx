import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { criarRotas } from "./router";

const router = createBrowserRouter(criarRotas());

export default function App() {
  return <RouterProvider router={router} />;
}
