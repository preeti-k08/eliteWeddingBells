import { request } from './api';

export const authService = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  sendOtp: () => request('/auth/otp/send', { method: 'POST' }),
  verifyOtp: (code) => request('/auth/otp/verify', { method: 'POST', body: { code } }),
  me: () => request('/auth/me'),
};
