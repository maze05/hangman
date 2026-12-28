
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(
    () => localStorage.getItem("hangmanUsername") || ""
  );

  const isLoggedIn = username !== "";

  const login = (name) => {
    const cleanName = name.trim();

    if (!cleanName) return;

    localStorage.setItem("hangmanUsername", cleanName);
    setUsername(cleanName);
  };

  const logout = () => {
    localStorage.removeItem("hangmanUsername");
    setUsername("");
  };

  return (
    <AuthContext.Provider
      value={{ username, isLoggedIn, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
