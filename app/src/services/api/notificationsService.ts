import api from './axiosConfig';
import {Notificacao, PaginatedResponse} from '../../types';

export const notificationsService = {
  getAll: async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<Notificacao>> => {
    const response = await api.get(`/notifications?page=${page}&limit=${limit}`);
    return response.data;
  },

  getById: async (id: string): Promise<Notificacao> => {
    const response = await api.get(`/notifications/${id}`);
    return response.data;
  },

  markAsRead: async (id: string): Promise<Notificacao> => {
    const response = await api.patch(`/notifications/${id}/read`);
    return response.data;
  },

  markAllAsRead: async (): Promise<void> => {
    await api.patch('/notifications/read-all');
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/notifications/${id}`);
  },

  getUnread: async (): Promise<Notificacao[]> => {
    const response = await api.get('/notifications/unread');
    return response.data;
  },

  getByType: async (type: string): Promise<Notificacao[]> => {
    const response = await api.get(`/notifications/type/${type}`);
    return response.data;
  },

  getByPriority: async (priority: string): Promise<Notificacao[]> => {
    const response = await api.get(`/notifications/priority/${priority}`);
    return response.data;
  },
};
