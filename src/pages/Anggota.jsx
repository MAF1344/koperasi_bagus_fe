import {useState, useEffect} from 'react';
import toast from 'react-hot-toast';
import {getAllAnggota, createAnggota, deleteAnggota} from '../services/anggotaService';

const Anggota = () => {
  const [anggota, setAnggota] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({nomor_anggota: '', nama_lengkap: '', jenis_kelamin: '', tempat_lahir: '', tanggal_lahir: '', alamat: '', no_telepon: '', status: 'baru'});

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

  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nomor_anggota || !form.nama_lengkap) {
      toast.error('Nomor anggota dan nama lengkap wajib diisi');
      return;
    }

    try {
      await createAnggota(form);
      toast.success('Anggota berhasil ditambahkan');
      setForm({nomor_anggota: '', nama_lengkap: '', jenis_kelamin: '', tempat_lahir: '', tanggal_lahir: '', alamat: '', no_telepon: '', status: 'baru'});
      fetchAnggota();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menambahkan anggota');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus anggota ini?')) return;
    try {
      await deleteAnggota(id);
      toast.success('Anggota berhasil dihapus');
      fetchAnggota();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menghapus anggota');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daftar Anggota Koperasi</h1>
          <p className="text-sm text-gray-600 mt-1">Kelola profil anggota koperasi dan data personal.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Daftar Anggota</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nomor</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="px-4 py-8 text-center text-gray-500">Memuat data anggota...</td>
                    </tr>
                  ) : anggota.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-4 py-8 text-center text-gray-500">Belum ada anggota terdaftar.</td>
                    </tr>
                  ) : (
                    anggota.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-700">{item.nomor_anggota}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{item.nama_lengkap}</td>
                        <td className="px-4 py-3 text-sm capitalize text-gray-700">{item.status}</td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-800">Hapus</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tambah Anggota Baru</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Anggota</label>
              <input name="nomor_anggota" value={form.nomor_anggota} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <input name="nama_lengkap" value={form.nama_lengkap} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
                <input name="jenis_kelamin" value={form.jenis_kelamin} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
                <input type="date" name="tanggal_lahir" value={form.tanggal_lahir} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tempat Lahir</label>
              <input name="tempat_lahir" value={form.tempat_lahir} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
              <textarea name="alamat" value={form.alamat} onChange={handleChange} rows="3" className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No Telepon</label>
                <input name="no_telepon" value={form.no_telepon} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select name="status" value={form.status} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500">
                  <option value="baru">Baru</option>
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>
            <div>
              <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors">Simpan Anggota</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Anggota;
