import { API_BASE_URL, BACKEND_ENABLED } from '../constants/config';

/**
 * Single HTTP entry point. All service modules go through `request`,
 * so Phase 2 only needs to enable the backend flag and (optionally)
 * adjust auth headers here.
 */
export class BackendNotConnectedError extends Error {
  constructor() {
    super('The backend is not connected yet.');
    this.name = 'BackendNotConnectedError';
  }
}

export async function request(path, { method = 'GET', body, params, signal } = {}) {
  if (!BACKEND_ENABLED) throw new BackendNotConnectedError();
  const query = params ? `?${new URLSearchParams(params)}` : '';
  const token = localStorage.getItem('ewb_token');
  const res = await fetch(`${API_BASE_URL}${path}${query}`, {
    method,
    signal,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

/** For list endpoints: resolves to an empty result while the backend is absent. */
export async function requestList(path, opts) {
  try {
    return await request(path, opts);
  } catch (err) {
    if (err instanceof BackendNotConnectedError) return { items: [], total: 0, connected: false };
    throw err;
  }
}
