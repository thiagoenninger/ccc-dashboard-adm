import { FolhaTokens } from "./dev/FolhaTokens";
export default function App() {
  if (
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get("dev") === "tokens"
  ) {
    return <FolhaTokens />;
  }
  return (
    <main>
      <h1>Espaço Expositivo — Administração</h1>
    </main>
  );
}
