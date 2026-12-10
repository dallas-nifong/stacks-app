import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

// The signed-in reader's session and profile, plus account actions.
// See AuthProvider.
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside <AuthProvider>");
  return value;
}
