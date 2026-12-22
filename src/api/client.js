import { demoApi } from '../data/demoStore.js';

const TOKEN_KEY = 'nikhil_estates_token';

/**
 * Standalone Demo Mode is enabled by default whenever no backend URL is configured,
 * so the frontend can be deployed independently on Vercel, Netlify, or GitHub Pages.
 *
 * To connect to the live Express + MongoDB Atlas backend later, set:
 *   VITE_API_URL=https://your-backend-host.com/api
 * (or VITE_USE_BACKEND=true in local dev with Vite proxy).
 */
const API_BASE = import.meta.env.VITE_API_URL || '';
export const IS_DEMO_MODE =
  !API_BASE && import.meta.env.VITE_USE_BACKEND !== 'true';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const base = API_BASE ? API_BASE.replace(/\/$/, '') : '/api';
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${base}${path}`, {
      ...options,
      headers,
    });
  } catch {
    const err = new Error('Unable to reach the server. Please check your connection and try again.');
    err.status = 0;
    throw err;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const err = new Error(data?.error || `Request failed (${response.status})`);
    err.status = response.status;
    err.fieldErrors = data?.fieldErrors || null;
    throw err;
  }

  return data;
}

const remoteApi = {
  health: () => request('/health'),

  getProperties: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== '' && v !== 'all') {
        qs.set(k, String(v));
      }
    });
    const query = qs.toString();
    return request(`/properties${query ? `?${query}` : ''}`);
  },
  getProperty: (idOrSlug) => request(`/properties/${encodeURIComponent(idOrSlug)}`),
  getStats: () => request('/properties/stats'),
  createProperty: (payload) =>
    request('/properties', { method: 'POST', body: JSON.stringify(payload) }),
  updateProperty: (id, payload) =>
    request(`/properties/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteProperty: (id) =>
    request(`/properties/${id}`, { method: 'DELETE' }),

  submitInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  getInquiries: (status) =>
    request(`/inquiries${status && status !== 'all' ? `?status=${encodeURIComponent(status)}` : ''}`),
  updateInquiry: (id, payload) =>
    request(`/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteInquiry: (id) =>
    request(`/inquiries/${id}`, { method: 'DELETE' }),

  login: (credentials) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  me: () => request('/auth/me'),
};

export const api = IS_DEMO_MODE ? demoApi : remoteApi;
