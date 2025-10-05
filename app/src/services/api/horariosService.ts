import api from './axiosConfig';
import {Horario, CreateHorarioRequest, PaginatedResponse} from '../../types';

export const horariosService = {
  getAll: async (): Promise<Horario[]> => {
    const response = await api.get('/horarios');
    return response.data;
  },

  getById: async (id: string): Promise<Horario> => {
    const response = await api.get(`/horarios/${id}`);
    return response.data;
  },

  create: async (data: CreateHorarioRequest): Promise<Horario> => {
    const response = await api.post('/horarios', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateHorarioRequest>): Promise<Horario> => {
    const response = await api.put(`/horarios/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/horarios/${id}`);
  },

  toggleStatus: async (id: string): Promise<Horario> => {
    const response = await api.patch(`/horarios/${id}/toggle`);
    return response.data;
  },

  getByDiaSemana: async (diaSemana: string): Promise<Horario[]> => {
    const response = await api.get(`/horarios/dia/${diaSemana}`);
    return response.data;
  },
};
