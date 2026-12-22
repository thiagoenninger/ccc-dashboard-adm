import { createContext } from "react";

/** Sessão do administrador: { usuario, carregando, sair }. Fornecido por SessionProvider. */
export const SessionContext = createContext(null);
