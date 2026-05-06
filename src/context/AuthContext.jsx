import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, loginUser, registerUser } from "../services/mockApi";

const AuthContext = createContext(null);
const STORAGE_KEY = "campus-sms-auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const restoreSession = async () => {
      const savedSession = window.localStorage.getItem(STORAGE_KEY);

      if (!savedSession) {
        setIsReady(true);
        return;
      }

      try {
        const parsedSession = JSON.parse(savedSession);
        setUser(parsedSession.user);
        const refreshedUser = await getCurrentUser();
        const nextSession = { ...parsedSession, user: refreshedUser };
        setUser(refreshedUser);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      } finally {
        setIsReady(true);
      }
    };

    restoreSession();
  }, []);

  const login = async (credentials) => {
    const session = await loginUser(credentials);
    setUser(session.user);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session.user;
  };

  const register = async (values) => {
    const session = await registerUser(values);
    setUser(session.user);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session.user;
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isReady, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
