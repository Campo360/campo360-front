import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
});

api.interceptors.request.use(async (config) => {
  const saved = await AsyncStorage.getItem('@auth');
  if (saved) {
    const auth: { token: { token: string } } = JSON.parse(saved);
    const token = auth?.token?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (error.code === 'ERR_NETWORK' && !config._retried) {
      config._retried = true;
      const method = config.method?.toUpperCase();
      if (method !== 'GET') {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      return api(config);
    }
    return Promise.reject(error);
  }
);


export default api;

export async function uploadFormData(path: string, formData: FormData): Promise<any> {
  const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL;
  const saved = await AsyncStorage.getItem('@auth');
  let token = '';
  if (saved) {
    const auth: { token: { token: string } } = JSON.parse(saved);
    token = auth?.token?.token ?? '';
  }

  const response = await fetch(`${baseURL}${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message ?? 'Upload failed');
  return data;
}