import axios from 'axios';
import { handleMockRequest } from '../mock/mockAdapter';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const isMockMode = {
  active: true, // Default to true until live server responds with valid data
  listeners: new Set(),
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  },
  setActive(val) {
    if (this.active !== val) {
      this.active = val;
      this.listeners.forEach((fn) => fn(val));
    }
  },
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 3500, // Quick timeout to fail fast and show mock data if backend not connected
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Authorization Bearer token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Check if response has no data or empty collection that should fall back to mock
function isDataEmpty(data) {
  if (data === null || data === undefined) return true;
  if (Array.isArray(data) && data.length === 0) return true;
  if (typeof data === 'object' && Object.keys(data).length === 0) return true;
  return false;
}

// Auto mock fallback and auto token refresh
api.interceptors.response.use(
  (response) => {
    // If backend connected and returned actual content
    if (!isDataEmpty(response.data)) {
      isMockMode.setActive(false);
      return response;
    }

    // Backend is connected but returned NO data -> Fallback to mock data
    console.info(`[API] Empty data received for ${response.config?.url}. Falling back to mock data.`);
    try {
      const mockResult = handleMockRequest(response.config);
      if (mockResult !== undefined) {
        response.data = mockResult;
      }
    } catch (err) {
      console.warn('[Mock Fallback Error]:', err);
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config || {};

    // 1. If backend returned 401 Unauthorized with real refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken && !refreshToken.startsWith('mock-')) {
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: refreshToken,
          });
          const newAccess = res.data.access;
          localStorage.setItem('access_token', newAccess);
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return api(originalRequest);
        } catch (refreshErr) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('user_info');
        }
      }
    }

    // 2. If backend is not connected, connection refused, 404, 500, or timed out
    // Gracefully handle with mock data
    isMockMode.setActive(true);
    try {
      const mockResult = handleMockRequest(originalRequest);
      if (mockResult !== undefined) {
        return {
          data: mockResult,
          status: 200,
          statusText: 'OK (Mock Data)',
          headers: {},
          config: originalRequest,
        };
      }
    } catch (mockErr) {
      console.error('[Mock API Error]:', mockErr);
    }

    return Promise.reject(error);
  }
);

export default api;
