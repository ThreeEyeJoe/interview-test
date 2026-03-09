import axios from 'axios';

// Ready to use. Example:
//   import api from '../services/api';
//   const { data } = await api.get('/loan-config');
//   const { data } = await api.get('/cars');
//   const { data } = await api.post('/calculate', { amount: 10000, termMonths: 36 });

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
});

export default api;
