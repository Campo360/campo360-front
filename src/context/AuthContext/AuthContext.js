import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadToken() {
      const saved = await AsyncStorage.getItem("@token");
      if (saved) {
        setToken(JSON.parse(saved));
      }
      setLoading(false);
    }
    loadToken();
  }, []);

  async function login(tokenRecebido) {
    setToken(tokenRecebido);
    await AsyncStorage.setItem("@token", JSON.stringify(tokenRecebido));
  }

  async function logout() {
    setToken(null);
    await AsyncStorage.removeItem("@token");
  }

  return (
    <AuthContext.Provider value={{ token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
