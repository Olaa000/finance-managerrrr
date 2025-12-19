import { createContext, useState, useEffect } from "react";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [token, setToken] = useState(localStorage.getItem("accessToken"));
  const [userId, setUserId] = useState<{id: number;name: string; email: string; role: string }| null>(null);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("accessToken", token);

      try {
        const decoded: any = jwtDecode(token);
        setUserId(decoded.id);
      } catch (e) {
        console.error("JWT decode error:", e);
        setUserId(null);
      }
    } else {
      delete api.defaults.headers.common["Authorization"];
      localStorage.removeItem("accessToken");
      setUserId(null);
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    const resp = await api.post("/v1/users/login", { email, password });
    const data = resp.data;

    if (data.accessToken) setToken(data.accessToken);

    return data;
  };

  const logout = async () => {
    try {
      await api.post("/v1/users/logout");
    } catch {}
    setToken(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ token, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
