import api from './axiosConfig';
import {Servidor, CreateServidorRequest, PaginatedResponse} from '../../types';

export const servidoresService = {
  getAll: async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<Servidor>> => {
    const response = await api.get(`/servidores?page=${page}&limit=${limit}`);
    return response.data;
  },

  getById: async (id: string): Promise<Servidor> => {
    const response = await api.get(`/servidores/${id}`);
    return response.data;
  },

  create: async (data: CreateServidorRequest): Promise<Servidor> => {
    const response = await api.post('/servidores', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateServidorRequest>): Promise<Servidor> => {
    const response = await api.put(`/servidores/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/servidores/${id}`);
  },

  search: async (query: string): Promise<Servidor[]> => {
    const response = await api.get(`/servidores/search?q=${query}`);
    return response.data;
  },

  getByDepartamento: async (departamento: string): Promise<Servidor[]> => {
    const response = await api.get(`/servidores/departamento/${departamento}`);
    return response.data;
  },
};
