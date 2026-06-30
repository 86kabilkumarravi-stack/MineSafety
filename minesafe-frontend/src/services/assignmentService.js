import api from './api';

export const getAllAssignments = async () => {
  const response = await api.get('/assignments');
  return response.data;
};

export const getMyAssignments = async () => {
  const response = await api.get('/assignments/my');
  return response.data;
};

export const createAssignment = async (data) => {
  const response = await api.post('/assignments', data);
  return response.data;
};

export const returnEquipment = async (id) => {
  const response = await api.put(`/assignments/return/${id}`, {});
  return response.data;
};
