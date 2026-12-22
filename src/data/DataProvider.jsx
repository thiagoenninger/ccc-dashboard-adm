import { useState } from "react";
import { DataContext } from "./dataContext";
import { createMemoryRepositories } from "./memory/createMemoryRepositories";

export function DataProvider({ repositorios, children }) {
  const [padrao] = useState(() => repositorios ?? createMemoryRepositories());
  return (
    <DataContext.Provider value={repositorios ?? padrao}>
      {children}
    </DataContext.Provider>
  );
}
