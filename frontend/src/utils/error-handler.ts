import { AxiosError } from 'axios';

export interface ErrorResponse {
  message?: string;
  error?: string;
  field?: string;
}


export function handleApiError(error: AxiosError<ErrorResponse>) {
  const status = error.response?.status;
  const url = error.config?.url || '';
  const isAuthRoute = url.includes('/login') || url.includes('/register');

  switch (status) {
    case 401:
      if (!isAuthRoute) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
      }
      break;

    case 409:
    case 404:
    case 500:
      break;

    default:
      break;
  }

  return error;
}

