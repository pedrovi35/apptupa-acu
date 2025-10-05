import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuração base do Axios
const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  async (config) => {
    console.log('🌐 Axios Request:', config.method?.toUpperCase(), config.url);
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('🔥 Request Error:', error);
    return Promise.reject(error);
  }
);

// Interceptor para tratar respostas
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    // Redirecionar se não for a rota de login
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      await AsyncStorage.multiRemove(['authToken', 'user']);
      // Em React Native, você pode usar um sistema de navegação global
      // ou emitir um evento para o contexto de autenticação
    }
    
    return Promise.reject(error);
  }
);

export default api;
