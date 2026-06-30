import api from './api';

export const getAllVideos = async () => {
  const response = await api.get('/videos');
  return response.data;
};

export const uploadVideo = async (formData) => {
  const response = await api.post('/videos', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const deleteVideo = async (id) => {
  const response = await api.delete(`/videos/${id}`);
  return response.data;
};
