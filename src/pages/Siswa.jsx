import {useState, useEffect} from 'react';
import toast from 'react-hot-toast';
import {getAllSiswa, createSiswa, deleteSiswa} from '../services/siswaService';
import {getAllAnggota} from '../services/anggotaService';

const Siswa = () => {
  const [siswa, setSiswa] = useState([]);
  const [anggota, setAnggota] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({anggota_id: '', nisn: '', nama_siswa: '', kelas: '', sekolah: ''});

  const fetchData = async () => {
    try {
      setLoading(true);
      const [siswaRes, anggotaRes] = await Promise.all([getAllSiswa(), getAllAnggota()]);
      setSiswa(siswaRes.data);
      setAnggota(anggotaRes.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal mengambil data siswa / anggota');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.anggota_id || !form.nama_siswa) {
      toast.error('Anggota dan nama siswa wajib diisi');
      return;
    }

    try {
      await createSiswa(form);
      toast.success('Data siswa berhasil ditambahkan');
      setForm({anggota_id: '', nisn: '', nama_siswa: '', kelas: '', sekolah: ''});
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menambahkan siswa');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data siswa ini?')) return;
    try {
      await deleteSiswa(id);
      toast.success('Data siswa berhasil dihapus');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menghapus siswa');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daftar Murid / Siswa</h1>
          <p className="text-sm text-gray-600 mt-1">Kelola data siswa yang terhubung dengan anggota koperasi.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Daftar Siswa</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Siswa</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anggota</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kelas</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sekolah</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-gray-500">Memuat data siswa...</td>
                    </tr>
                  ) : siswa.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-gray-500">Belum ada siswa terdaftar.</td>
                    </tr>
                  ) : (
                    siswa.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">{item.nama_siswa}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{item.anggota_nama || item.nomor_anggota || 'N/A'}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{item.kelas || '-'}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{item.sekolah || '-'}</td>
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
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tambah Data Siswa</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Anggota</label>
              <select name="anggota_id" value={form.anggota_id} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500">
                <option value="">Pilih anggota</option>
                {anggota.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nama_lengkap} ({item.nomor_anggota})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Siswa</label>
              <input name="nama_siswa" value={form.nama_siswa} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">NISN</label>
              <input name="nisn" value={form.nisn} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                <input name="kelas" value={form.kelas} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sekolah</label>
                <input name="sekolah" value={form.sekolah} onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div>
              <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors">Simpan Data Siswa</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Siswa;
