import api from './api';
import { GOOGLE_AUTH_URL } from '../utils/constants';

export const login = async (username, password) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const getGoogleAuthUrl = () => GOOGLE_AUTH_URL;
