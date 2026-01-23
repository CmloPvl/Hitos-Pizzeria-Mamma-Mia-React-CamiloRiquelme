import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // 🔐 token simulado
  const [token, setToken] = useState(true);

  // 🚪 logout
  const logout = () => {
    setToken(false);
  };

  // 🔓 login (opcional, pero útil)
  const login = () => {
    setToken(true);
  };

  return (
    <UserContext.Provider
      value={{
        token,
        logout,
        login,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
