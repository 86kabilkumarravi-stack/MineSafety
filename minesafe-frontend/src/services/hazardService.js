import api from './api';

export const getAllHazards = async () => {
  const response = await api.get('/hazards');
  return response.data;
};

export const createHazard = async (data) => {
  const response = await api.post('/hazards', data);
  return response.data;
};

export const updateHazard = async (id, data) => {
  const response = await api.put(`/hazards/${id}`, data);
  return response.data;
};
