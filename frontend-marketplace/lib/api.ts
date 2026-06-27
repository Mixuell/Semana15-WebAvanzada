export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const formatPrice = (value: string | number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
  }).format(Number(value));

export const getStoredToken = () => {
  if (typeof document === 'undefined') {
    return '';
  }

  return localStorage.getItem('token') || '';
};

export const authHeaders = () => {
  const token = getStoredToken();

  return token ? { Authorization: `Bearer ${token}` } : {};
};
