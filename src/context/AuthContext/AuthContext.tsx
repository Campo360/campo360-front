import type { AuthContextType, AuthData, AuthProviderProps, AuthToken, AuthUser } from './types'
import { createContext, useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import api, { setApiToken } from '../../services/api' // ← importa setApiToken

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: AuthProviderProps) {
  const [auth, setAuth] = useState<AuthData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aquece a stack de rede fazendo uma requisição leve
    fetch(`${process.env.EXPO_PUBLIC_API_BASE_URL}/health`)
      .catch(() => { }); // ignora erro, só aquece

    async function loadAuth() {
      const saved = await AsyncStorage.getItem('@auth');
      if (saved) {
        const parsed: AuthData = JSON.parse(saved);
        setAuth(parsed);
        setApiToken(parsed.token.token);
      }
      setLoading(false);
    }
    loadAuth();
  }, []);

  async function login(token: AuthToken, user: AuthUser): Promise<void> {
    const fullData: AuthData = { token, user };
    setAuth(fullData);
    setApiToken(token.token);
    await AsyncStorage.setItem('@auth', JSON.stringify(fullData));
  }

  async function logout(): Promise<void> {
    setAuth(null);
    setApiToken(null); // ← limpa memória no logout
    await AsyncStorage.removeItem('@auth');
    api.post('/logout').catch(() => { });
  }

  async function updateUser(fields: Partial<AuthUser>): Promise<void> {
    if (!auth) return;
    const fullData: AuthData = { ...auth, user: { ...auth.user, ...fields } };
    setAuth(fullData);
    await AsyncStorage.setItem('@auth', JSON.stringify(fullData));
  }

  return (
    <AuthContext.Provider value={{ auth, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}