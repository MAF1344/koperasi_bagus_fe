import api from './api';

export const getAllAnggota = async () => {
  const response = await api.get('/anggota');
  return response.data;
};

export const createAnggota = async (anggotaData) => {
  const response = await api.post('/anggota', anggotaData);
  return response.data;
};

export const updateAnggota = async (id, anggotaData) => {
  const response = await api.put(`/anggota/${id}`, anggotaData);
  return response.data;
};

export const deleteAnggota = async (id) => {
  const response = await api.delete(`/anggota/${id}`);
  return response.data;
};

export default {
  getAllAnggota,
  createAnggota,
  updateAnggota,
  deleteAnggota,
};
