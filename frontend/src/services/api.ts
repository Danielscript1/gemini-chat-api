import axios from 'axios';
import { toast } from 'react-toast';
import { handleApiError } from '../utils/error-handler';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const handledError = handleApiError(error);

    if (status !== 401 && status !== 409) {
      toast.error("Oops! Algo deu errado, tente novamente mais tarde.");
    }

    return Promise.reject(handledError);
  }
);

export default api;


