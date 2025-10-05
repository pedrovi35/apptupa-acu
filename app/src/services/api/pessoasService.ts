import api from './axiosConfig';
import {Pessoa, CreatePessoaRequest, PaginatedResponse} from '../../types';

export const pessoasService = {
  getAll: async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<Pessoa>> => {
    const response = await api.get(`/pessoas?page=${page}&limit=${limit}`);
    return response.data;
  },

  getById: async (id: string): Promise<Pessoa> => {
    const response = await api.get(`/pessoas/${id}`);
    return response.data;
  },

  create: async (data: CreatePessoaRequest): Promise<Pessoa> => {
    const response = await api.post('/pessoas', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreatePessoaRequest>): Promise<Pessoa> => {
    const response = await api.put(`/pessoas/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/pessoas/${id}`);
  },

  search: async (query: string): Promise<Pessoa[]> => {
    const response = await api.get(`/pessoas/search?q=${query}`);
    return response.data;
  },
};
