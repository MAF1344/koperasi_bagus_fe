import {useState, useEffect} from 'react';
import {FiPlus, FiEdit2, FiTrash2, FiSearch} from 'react-icons/fi';
import toast from 'react-hot-toast';
import {getAllAnggota, createAnggota, deleteAnggota, updateAnggota} from '../services/anggotaService';
import AnggotaModal from '../components/AnggotaModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

const Anggota = () => {
  const [anggota, setAnggota] = useState([]);
  const [filteredAnggota, setFilteredAnggota] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAnggota, setSelectedAnggota] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchAnggota = async () => {
    try {
      setLoading(true);
      const response = await getAllAnggota();
      setAnggota(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal mengambil data anggota');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnggota();
  }, []);

  useEffect(() => {
    let list = anggota;
    if (statusFilter !== 'all') {
      list = list.filter((a) => (a.status || '').toLowerCase() === statusFilter.toLowerCase());
    }
    if (searchTerm) {
      list = list.filter((a) => a.nama_lengkap.toLowerCase().includes(searchTerm.toLowerCase()) || (a.nomor_anggota && a.nomor_anggota.includes(searchTerm)));
    }
    setFilteredAnggota(list);
  }, [anggota, searchTerm, statusFilter]);

  const handleSubmit = async (formData) => {
    try {
      setModalLoading(true);
      if (selectedAnggota) {
        await updateAnggota(selectedAnggota.id, formData);
        toast.success('Anggota berhasil diperbarui');
      } else {
        await createAnggota(formData);
        toast.success('Anggota berhasil ditambahkan');
      }
      setIsModalOpen(false);
      setSelectedAnggota(null);
      fetchAnggota();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menyimpan anggota');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = (item) => {
    setSelectedAnggota(item);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setModalLoading(true);
      await deleteAnggota(selectedAnggota.id);
      toast.success('Anggota berhasil dihapus');
      setIsDeleteModalOpen(false);
      setSelectedAnggota(null);
      fetchAnggota();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menghapus anggota');
    } finally {
      setModalLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedAnggota(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedAnggota(item);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelola Anggota</h1>
          <p className="text-sm text-gray-600 mt-1">Manajemen Anggota koperasi</p>
        </div>
        <div>
          <button onClick={handleAdd} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors">
            <FiPlus /> Tambah Anggota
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
                placeholder="Cari nama atau nomor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div className="w-full md:w-48">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
              <option value="all">Semua Status</option>
              {[...new Set(anggota.map((a) => a.status).filter(Boolean))].map((s) => (
                <option key={s} value={s}>
                  {s}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nomor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    Memuat data anggota...
                  </td>
                </tr>
              ) : filteredAnggota.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    Belum ada anggota terdaftar.
                  </td>
                </tr>
              ) : (
                filteredAnggota.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.nomor_anggota}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.nama_lengkap}</div>
                      {item.no_telepon && <div className="text-xs text-gray-500 mt-1">{item.no_telepon}</div>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm capitalize text-gray-700">{item.status}</td>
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
      <AnggotaModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAnggota(null);
        }}
        onSubmit={handleSubmit}
        anggota={selectedAnggota}
        loading={modalLoading}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedAnggota(null);
        }}
        onConfirm={handleConfirmDelete}
        userName={selectedAnggota?.nama_lengkap}
        message="Apakah Anda yakin ingin menghapus anggota"
        loading={modalLoading}
      />
    </div>
  );
};

export default Anggota;
