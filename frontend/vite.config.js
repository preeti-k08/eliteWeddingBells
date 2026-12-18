import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development (and `vite preview`) forward /api to the Express server so the login cookie stays same-origin.
const api = { '/api': { target: process.env.API_URL || 'http://localhost:5000', changeOrigin: false } };

export default defineConfig({ plugins: [react()], server: { proxy: api }, preview: { proxy: api } });
