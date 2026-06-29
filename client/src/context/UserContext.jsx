import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get user from localStorage on app load
    const storedUser = localStorage.getItem("tm_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("tm_user");
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    const stringifiedUser = JSON.stringify(userData);
    localStorage.setItem("tm_user", stringifiedUser);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("tm_user");
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
