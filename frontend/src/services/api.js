import { API_BASE_URL, BACKEND_ENABLED } from '../constants/config';

/** Single HTTP entry point. Login is an httpOnly cookie set by the server, so every call sends credentials. */
export class BackendNotConnectedError extends Error {
  constructor() {
    super('The backend is not connected yet.');
    this.name = 'BackendNotConnectedError';
  }
}

async function send(path, init) {
  if (!BACKEND_ENABLED) throw new BackendNotConnectedError();
  let res;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, { credentials: 'include', ...init });
  } catch {
    throw new Error('Could not reach the server. Please check your connection and try again.');
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(data?.message || 'Request failed'), { status: res.status });
  return data;
}

export function request(path, { method = 'GET', body, params, signal } = {}) {
  const query = params ? `?${new URLSearchParams(Object.entries(params).filter(([, v]) => v))}` : '';
  return send(`${path}${query}`, {
    method,
    signal,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
}

export function upload(path, field, file) {
  const form = new FormData();
  form.append(field, file);
  return send(path, { method: 'POST', body: form });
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
