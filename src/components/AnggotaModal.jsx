import {useState, useEffect} from 'react';
import {FiX, FiUser, FiPhone} from 'react-icons/fi';
import toast from 'react-hot-toast';

const AnggotaModal = ({isOpen, onClose, onSubmit, anggota, loading}) => {
  const isEdit = !!anggota;

  const [formData, setFormData] = useState({nomor_anggota: '', nama_lengkap: '', jenis_kelamin: '', tempat_lahir: '', tanggal_lahir: '', alamat: '', no_telepon: '', status: 'baru'});

  useEffect(() => {
    if (anggota) {
      setFormData({
        nomor_anggota: anggota.nomor_anggota || '',
        nama_lengkap: anggota.nama_lengkap || '',
        jenis_kelamin: anggota.jenis_kelamin || '',
        tempat_lahir: anggota.tempat_lahir || '',
        tanggal_lahir: anggota.tanggal_lahir || '',
        alamat: anggota.alamat || '',
        no_telepon: anggota.no_telepon || '',
        status: anggota.status || 'baru',
      });
    } else {
      setFormData({nomor_anggota: '', nama_lengkap: '', jenis_kelamin: '', tempat_lahir: '', tanggal_lahir: '', alamat: '', no_telepon: '', status: 'baru'});
    }
  }, [anggota]);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nomor_anggota || !formData.nama_lengkap) {
      toast.error('Nomor anggota dan nama lengkap wajib diisi');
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
            <h3 className="text-xl font-bold text-gray-900">{isEdit ? 'Edit Anggota' : 'Tambah Anggota'}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <FiX className="text-2xl" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nomor Anggota <span className="text-red-500">*</span>
              </label>
              <input name="nomor_anggota" value={formData.nomor_anggota} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiUser className="text-gray-400" />
                </div>
                <input name="nama_lengkap" value={formData.nama_lengkap} onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
                <select name="jenis_kelamin" value={formData.jenis_kelamin} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary">
                  <option value="">Pilih</option>
                  <option value="laki-laki">Laki-laki</option>
                  <option value="perempuan">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Lahir</label>
                <input type="date" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tempat Lahir</label>
              <input name="tempat_lahir" value={formData.tempat_lahir} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
              <textarea name="alamat" value={formData.alamat} onChange={handleChange} rows="3" className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No Telepon</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiPhone className="text-gray-400" />
                  </div>
                  <input name="no_telepon" value={formData.no_telepon} onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select name="status" value={formData.status} onChange={handleChange} className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary">
                  <option value="baru">Baru</option>
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors" disabled={loading}>
                Batal
              </button>
              <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (isEdit ? 'Menyimpan...' : 'Menambahkan...') : isEdit ? 'Simpan' : 'Tambah Anggota'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AnggotaModal;
