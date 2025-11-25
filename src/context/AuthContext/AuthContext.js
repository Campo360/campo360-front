import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from '../../services/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadToken() {
      const saved = await AsyncStorage.getItem("@auth");
      if (saved) {
        setToken(JSON.parse(saved));
      }
      setLoading(false);
    }
    loadToken();
  }, []);

  async function login(token, user) {
    const fullData = { token, user }
    setToken(fullData);
    await AsyncStorage.setItem("@auth", JSON.stringify(fullData));
  }

  async function logout() {
    setToken(null);
    await AsyncStorage.removeItem("@auth");
  }

  async function register({ full_name, email, password, profile_type }) {
    await api.post("/users", {
      full_name,
      email,
      password,
      profile_type,
    });
  }

  return (
    <AuthContext.Provider value={{ token, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
