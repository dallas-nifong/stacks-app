import { createContext, useContext } from "react";

export const AppStateContext = createContext(null);

// Shared app state (shelves, ratings, filters, toast...). See AppStateProvider.
export function useAppState() {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used inside <AppStateProvider>");
  return value;
}
