import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

const api = axios.create({
  baseURL: apiBaseUrl,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("@token");
  if (token) {
    config.headers.Authorization = `bearer ${token}`;
  }
  return config;
});

export default api;
