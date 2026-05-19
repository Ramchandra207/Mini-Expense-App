import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const transactionsAPI = {
  list:   (params) => api.get('/transactions', { params }),
  get:    (id)     => api.get(`/transactions/${id}`),
  create: (data)   => api.post('/transactions', data),
  update: (id, d)  => api.put(`/transactions/${id}`, d),
  remove: (id)     => api.delete(`/transactions/${id}`),
};

export default api;
