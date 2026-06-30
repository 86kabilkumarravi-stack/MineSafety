import api from './api';

export const triggerSOS = async (data) => {
  const response = await api.post('/sos', data);
  return response.data;
};

export const getAllSOS = async () => {
  const response = await api.get('/sos');
  return response.data;
};

export const getActiveSOS = async () => {
  const response = await api.get('/sos/active');
  return response.data;
};

export const updateSOSStatus = async (id, status) => {
  const response = await api.put(`/sos/${id}/status`, null, {
    params: { status }
  });
  return response.data;
};
