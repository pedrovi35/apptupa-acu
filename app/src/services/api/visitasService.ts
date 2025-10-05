import api from './axiosConfig';
import {Visita, CreateVisitaRequest, UpdateVisitaRequest, PaginatedResponse} from '../../types';

export const visitasService = {
  getAll: async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<Visita>> => {
    const response = await api.get(`/visitas?page=${page}&limit=${limit}`);
    return response.data;
  },

  getById: async (id: string): Promise<Visita> => {
    const response = await api.get(`/visitas/${id}`);
    return response.data;
  },

  create: async (data: CreateVisitaRequest): Promise<Visita> => {
    const response = await api.post('/visitas', data);
    return response.data;
  },

  update: async (id: string, data: UpdateVisitaRequest): Promise<Visita> => {
    const response = await api.put(`/visitas/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/visitas/${id}`);
  },

  search: async (query: string): Promise<Visita[]> => {
    const response = await api.get(`/visitas/search?q=${query}`);
    return response.data;
  },

  getByStatus: async (status: string): Promise<Visita[]> => {
    const response = await api.get(`/visitas/status/${status}`);
    return response.data;
  },

  getByDate: async (date: string): Promise<Visita[]> => {
    const response = await api.get(`/visitas/date/${date}`);
    return response.data;
  },

  approve: async (id: string): Promise<Visita> => {
    const response = await api.patch(`/visitas/${id}/approve`);
    return response.data;
  },

  reject: async (id: string, reason?: string): Promise<Visita> => {
    const response = await api.patch(`/visitas/${id}/reject`, {reason});
    return response.data;
  },

  complete: async (id: string): Promise<Visita> => {
    const response = await api.patch(`/visitas/${id}/complete`);
    return response.data;
  },
};
