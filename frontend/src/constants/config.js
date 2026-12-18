// The Express API lives in /server. In development Vite forwards /api to it (see vite.config.js).
export const BACKEND_ENABLED = true;
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
// Pages inside the member area need a login.
export const ENFORCE_AUTH = true;
export const BRAND_NAME = 'Elite Wedding Bells';
