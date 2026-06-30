import api from './api';

export const submitChecklist = async (data) => {
  const response = await api.post('/checklists', data);
  return response.data;
};

export const getChecklistsByWorker = async (workerId) => {
  const response = await api.get(`/checklists/${workerId}`);
  return response.data;
};

export const getAllChecklists = async () => {
  const response = await api.get('/checklists');
  return response.data;
};
