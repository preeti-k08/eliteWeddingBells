import { request } from './api';

export const contactService = {
  send: (payload) => request('/contact', { method: 'POST', body: payload }),
};
