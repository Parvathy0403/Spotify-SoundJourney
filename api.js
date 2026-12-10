import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const serverMessage =
      error?.response?.data?.errors?.[0] ||
      error?.response?.data?.message ||
      error.message ||
      'Unexpected network error';
    return Promise.reject(new Error(serverMessage));
  }
);

export const journeyApi = {
  getAll: (params = {}) => apiClient.get('/journeys', { params }),
  getById: (id) => apiClient.get(`/journeys/${id}`),
  create: (payload) => apiClient.post('/journeys', payload),
  update: (id, payload) => apiClient.put(`/journeys/${id}`, payload),
  delete: (id) => apiClient.delete(`/journeys/${id}`),
  reorderSongs: (id, payload) => apiClient.put(`/journeys/${id}/reorder`, payload),
};

export const stageApi = {
  add: (journeyId, payload) => apiClient.post(`/journeys/${journeyId}/stages`, payload),
  update: (journeyId, stageId, payload) =>
    apiClient.put(`/journeys/${journeyId}/stages/${stageId}`, payload),
  delete: (journeyId, stageId) =>
    apiClient.delete(`/journeys/${journeyId}/stages/${stageId}`),
};

export const songApi = {
  add: (journeyId, stageId, payload) =>
    apiClient.post(`/journeys/${journeyId}/stages/${stageId}/songs`, payload),
  updateOrMove: (journeyId, stageId, songId, payload) =>
    apiClient.put(`/journeys/${journeyId}/stages/${stageId}/songs/${songId}`, payload),
  remove: (journeyId, stageId, songId) =>
    apiClient.delete(`/journeys/${journeyId}/stages/${stageId}/songs/${songId}`),
};

export const noteApi = {
  getAll: (params = {}) => apiClient.get('/notes', { params }),
  getById: (id) => apiClient.get(`/notes/${id}`),
  create: (payload) => apiClient.post('/notes', payload),
  update: (id, payload) => apiClient.put(`/notes/${id}`, payload),
  delete: (id) => apiClient.delete(`/notes/${id}`),
};

export const dashboardApi = {
  getStats: () => apiClient.get('/dashboard/stats'),
};

export const healthApi = {
  check: () => apiClient.get('/health'),
};

export default apiClient;
