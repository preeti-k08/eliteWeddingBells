import { request, requestList } from './api';

export const profileService = {
  search: (filters) => requestList('/profiles', { params: filters }),
  getById: (id) => request(`/profiles/${id}`),
  getMine: () => request('/profiles/me'),
  create: (payload) => request('/profiles', { method: 'POST', body: payload }),
  update: (payload) => request('/profiles/me', { method: 'PUT', body: payload }),
};
