import { useContext } from "react";
import { DataContext } from "../dataContext";

export function useRepositorios() {
  const repos = useContext(DataContext);
  if (!repos)
    throw new Error("useRepositorios precisa estar dentro de <DataProvider>.");
  return repos;
}
