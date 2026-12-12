// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context)
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem("queen_token");
    localStorage.removeItem("queen_cliente");
    delete axios.defaults.headers.common["Authorization"];
    setCliente(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("queen_token");
    const savedCliente = localStorage.getItem("queen_cliente");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          const parsed = savedCliente ? JSON.parse(savedCliente) : {};
          setCliente({
            ...parsed,
            id: parsed.id || decoded.clienteId,
            clienteId: decoded.clienteId,
            is_admin: Boolean(parsed.is_admin ?? decoded.is_admin),
          });
        } else {
          logout();
        }
      } catch (err) {
        logout();
      }
    }
    setLoading(false);
  }, [logout]);

  const login = useCallback((token, clienteData) => {
    localStorage.setItem("queen_token", token);
    if (clienteData) {
      localStorage.setItem("queen_cliente", JSON.stringify(clienteData));
    }
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setCliente(clienteData);
  }, []);

  return (
    <AuthContext.Provider value={{ cliente, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
