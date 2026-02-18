import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const authApi = {
  login: async (email: string, password: string) => {
    const res = await api.get(`/users?email=${email}&password=${password}`);
    return res.data[0] || null;
  },
};

export const usersApi = {
  getAll: () => api.get('/users').then(r => r.data),
  getById: (id: number) => api.get(`/users/${id}`).then(r => r.data),
  create: (data: any) => api.post('/users', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/users/${id}`, data).then(r => r.data),
  delete: (id: number) => api.delete(`/users/${id}`).then(r => r.data),
};

export const plantsApi = {
  getAll: () => api.get('/plants').then(r => r.data),
  getById: (id: number) => api.get(`/plants/${id}`).then(r => r.data),
  create: (data: any) => api.post('/plants', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/plants/${id}`, data).then(r => r.data),
  delete: (id: number) => api.delete(`/plants/${id}`).then(r => r.data),
};

export const transactionsApi = {
  getAll: () => api.get('/transactions').then(r => r.data),
  getByUserId: (userId: number) => api.get(`/transactions?userId=${userId}`).then(r => r.data),
  create: (data: any) => api.post('/transactions', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/transactions/${id}`, data).then(r => r.data),
  delete: (id: number) => api.delete(`/transactions/${id}`).then(r => r.data),
};

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const generateTransactionCode = (): string => {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(Math.random() * 900 + 100);
  return `TRX-${date}-${rand}`;
};
