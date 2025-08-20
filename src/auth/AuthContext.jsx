import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem("student_portal_user");
    return cached ? JSON.parse(cached) : null;
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (user) localStorage.setItem("student_portal_user", JSON.stringify(user));
    else localStorage.removeItem("student_portal_user");
  }, [user]);

  const login = (username) => {
    setUser({ username });
    navigate("/dashboard", { replace: true });
  };

  const logout = () => {
    setUser(null);
    navigate("/login", { replace: true });
  };

  const value = {
    isAuthenticated: !!user,
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
