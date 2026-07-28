import {useState, useEffect} from 'react';
import {FiPlus, FiEdit2, FiTrash2, FiSearch} from 'react-icons/fi';
import toast from 'react-hot-toast';
import {getAllSiswa, createSiswa, deleteSiswa, updateSiswa} from '../services/siswaService';
import SiswaModal from '../components/SiswaModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

const Siswa = () => {
  const [siswa, setSiswa] = useState([]);
  const [filteredSiswa, setFilteredSiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSiswaModalOpen, setIsSiswaModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedSiswa, setSelectedSiswa] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [kelasFilter, setKelasFilter] = useState('all');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [siswaRes] = await Promise.all([getAllSiswa()]);
      setSiswa(siswaRes.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal mengambil data siswa');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let list = siswa;
    if (kelasFilter !== 'all') {
      list = list.filter((s) => (s.kelas || '').toLowerCase() === kelasFilter.toLowerCase());
    }
    if (searchTerm) {
      list = list.filter((s) => s.nama_siswa.toLowerCase().includes(searchTerm.toLowerCase()) || (s.nisn && s.nisn.includes(searchTerm)));
    }
    setFilteredSiswa(list);
  }, [siswa, searchTerm, kelasFilter]);

  const handleSubmit = async (formData) => {
    try {
      setModalLoading(true);
      if (selectedSiswa) {
        await updateSiswa(selectedSiswa.id, formData);
        toast.success('Data siswa berhasil diperbarui');
      } else {
        await createSiswa(formData);
        toast.success('Data siswa berhasil ditambahkan');
      }
      setIsSiswaModalOpen(false);
      setSelectedSiswa(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menyimpan siswa');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = (siswaItem) => {
    setSelectedSiswa(siswaItem);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setModalLoading(true);
      await deleteSiswa(selectedSiswa.id);
      toast.success('Data siswa berhasil dihapus');
      setIsDeleteModalOpen(false);
      setSelectedSiswa(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menghapus siswa');
    } finally {
      setModalLoading(false);
    }
  };

  const handleAddSiswa = () => {
    setSelectedSiswa(null);
    setIsSiswaModalOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedSiswa(item);
    setIsSiswaModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Siswa/i</h1>
          <p className="text-sm text-gray-600 mt-1">Manajemen data Siswa/i</p>
        </div>
        <div>
          <button onClick={handleAddSiswa} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors">
            <FiPlus /> Tambah Siswa
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari nama atau NISN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div className="w-full md:w-48">
            <select value={kelasFilter} onChange={(e) => setKelasFilter(e.target.value)} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
              <option value="all">Semua Kelas</option>
              {/* derive class list from siswa data */}
              {[...new Set(siswa.map((s) => s.kelas).filter(Boolean))].map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Siswa</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anggota</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kelas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sekolah</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                    Memuat data siswa...
                  </td>
                </tr>
              ) : filteredSiswa.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                    Belum ada siswa terdaftar.
                  </td>
                </tr>
              ) : (
                filteredSiswa.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.nama_siswa}</div>
                      {item.nisn && <div className="text-xs text-gray-500 mt-1">NISN: {item.nisn}</div>}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.anggota_nama || item.nomor_anggota || 'N/A'}</td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.kelas || '-'}</td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.sekolah || '-'}</td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleEdit(item)} className="text-primary hover:text-secondary mr-3">
                        <FiEdit2 className="inline text-lg" />
                      </button>
                      <button onClick={() => handleDelete(item)} className="text-red-600 hover:text-red-900">
                        <FiTrash2 className="inline text-lg" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <SiswaModal
        isOpen={isSiswaModalOpen}
        onClose={() => {
          setIsSiswaModalOpen(false);
          setSelectedSiswa(null);
        }}
        onSubmit={handleSubmit}
        siswa={selectedSiswa}
        loading={modalLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedSiswa(null);
        }}
        onConfirm={handleConfirmDelete}
        userName={selectedSiswa?.nama_siswa}
        message="Apakah Anda yakin ingin menghapus siswa"
        loading={modalLoading}
      />
    </div>
  );
};

export default Siswa;
