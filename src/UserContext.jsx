import { createContext, useState } from "react";

export const UserContext = createContext();

const API_URL = "http://localhost:5000/api";

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState(null);

  // 🔐 LOGIN
  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Credenciales incorrectas");
      }

      const data = await response.json();

      setToken(data.token);
      setEmail(data.email);

      return true;
    } catch (error) {
      throw error;
    }
  };

  // 📝 REGISTER
  const register = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Error al registrarse");
      }

      const data = await response.json();

      setToken(data.token);
      setEmail(data.email);

      return true;
    } catch (error) {
      throw error;
    }
  };

  // 👤 PERFIL
  const getProfile = async () => {
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Token inválido");
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  };

  // 🚪 LOGOUT
  const logout = () => {
    setToken(null);
    setEmail(null);
  };

  return (
    <UserContext.Provider
      value={{
        token,
        email,
        login,
        register,
        logout,
        getProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
