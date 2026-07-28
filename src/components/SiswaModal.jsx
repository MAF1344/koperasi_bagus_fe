import {useState, useEffect} from 'react';
import {FiX, FiUser} from 'react-icons/fi';
import toast from 'react-hot-toast';

const SiswaModal = ({isOpen, onClose, onSubmit, siswa, loading, anggotaList = []}) => {
  const isEdit = !!siswa;

  const [formData, setFormData] = useState({anggota_id: '', nisn: '', nama_siswa: '', kelas: '', sekolah: ''});

  useEffect(() => {
    if (siswa) {
      setFormData({
        anggota_id: siswa.anggota_id || '',
        nisn: siswa.nisn || '',
        nama_siswa: siswa.nama_siswa || '',
        kelas: siswa.kelas || '',
        sekolah: siswa.sekolah || '',
      });
    } else {
      setFormData({anggota_id: '', nisn: '', nama_siswa: '', kelas: '', sekolah: ''});
    }
  }, [siswa]);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.anggota_id || !formData.nama_siswa) {
      toast.error('Anggota dan nama siswa wajib diisi');
      return;
    }

    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 transform transition-all">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">{isEdit ? 'Edit Siswa' : 'Tambah Siswa'}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <FiX className="text-2xl" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Anggota <span className="text-red-500">*</span>
              </label>
              <select name="anggota_id" value={formData.anggota_id} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required>
                <option value="">Pilih anggota</option>
                {anggotaList.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nama_lengkap} ({a.nomor_anggota})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Siswa <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="nama_siswa"
                  value={formData.nama_siswa}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Nama lengkap siswa"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NISN</label>
                <input name="nisn" value={formData.nisn} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                <input name="kelas" value={formData.kelas} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sekolah</label>
                <input name="sekolah" value={formData.sekolah} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors" disabled={loading}>
                Batal
              </button>
              <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (isEdit ? 'Menyimpan...' : 'Menambahkan...') : isEdit ? 'Simpan' : 'Tambah Siswa'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SiswaModal;
