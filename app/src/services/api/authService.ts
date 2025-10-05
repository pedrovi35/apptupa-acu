import api from './axiosConfig';
import {LoginRequest, LoginResponse, RegisterRequest, ForgotPasswordRequest} from '../../types';

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<any> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordRequest): Promise<any> => {
    const response = await api.post('/auth/forgot-password', data);
    return response.data;
  },

  refreshToken: async (): Promise<any> => {
    const response = await api.post('/auth/refresh');
    return response.data;
  },

  logout: async (): Promise<any> => {
    const response = await api.post('/auth/logout');
    return response.data;
  },
};
