import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import api from '../../services/api';
import type { AuthContextType, AuthData, AuthToken, AuthUser } from './types';

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [auth, setAuth] = useState<AuthData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAuth() {
      const saved = await AsyncStorage.getItem('@auth');
      if (saved) {
        setAuth(JSON.parse(saved));
      }
      setLoading(false);
    }
    loadAuth();
  }, []);

  async function login(token: AuthToken, user: AuthUser): Promise<void> {
    const fullData: AuthData = { token, user };
    setAuth(fullData);
    await AsyncStorage.setItem('@auth', JSON.stringify(fullData));
  }

  async function logout(): Promise<void> {
    try {
      await api.post('/logout');
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Erro ao sair',
        text2: error?.response?.data?.message || 'Não foi possível encerrar a sessão no servidor.',
      });
    }
    setAuth(null);
    await AsyncStorage.removeItem('@auth');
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
