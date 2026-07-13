import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach the access token to every outgoing request, if present.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('tm_access_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On a 401, clear the stale session so the app falls back to the login screen.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('tm_access_token');
      localStorage.removeItem('tm_refresh_token');
      localStorage.removeItem('tm_user');
    }
    return Promise.reject(error);
  }
);
