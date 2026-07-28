import api from './api';

export const getAllSiswa = async () => {
  const response = await api.get('/siswa');
  return response.data;
};

export const createSiswa = async (siswaData) => {
  const response = await api.post('/siswa', siswaData);
  return response.data;
};

export const updateSiswa = async (id, siswaData) => {
  const response = await api.put(`/siswa/${id}`, siswaData);
  return response.data;
};

export const deleteSiswa = async (id) => {
  const response = await api.delete(`/siswa/${id}`);
  return response.data;
};

export default {
  getAllSiswa,
  createSiswa,
  updateSiswa,
  deleteSiswa,
};
