import api from './axiosConfig';
import {OrganogramaItem, DashboardStats} from '../../types';

export const organogramaService = {
  getOrganograma: async (): Promise<OrganogramaItem[]> => {
    const response = await api.get('/organograma');
    return response.data;
  },

  getByNivel: async (nivel: number): Promise<OrganogramaItem[]> => {
    const response = await api.get(`/organograma/nivel/${nivel}`);
    return response.data;
  },

  getByDepartamento: async (departamento: string): Promise<OrganogramaItem[]> => {
    const response = await api.get(`/organograma/departamento/${departamento}`);
    return response.data;
  },
};

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  getVisitasPorMes: async (): Promise<any[]> => {
    const response = await api.get('/dashboard/visitas-por-mes');
    return response.data;
  },

  getVisitasPorStatus: async (): Promise<any[]> => {
    const response = await api.get('/dashboard/visitas-por-status');
    return response.data;
  },

  getVisitasRecentes: async (): Promise<any[]> => {
    const response = await api.get('/dashboard/visitas-recentes');
    return response.data;
  },
};
