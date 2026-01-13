import { useState } from 'react';
import { ArrowLeft, Camera, User, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Language, getTranslation } from '../../utils/translations';

interface EditProfilePageProps {
  isDark: boolean;
  onNavigate: (page: string) => void;
  language: Language;
}

export function EditProfilePage({ isDark, onNavigate, language }: EditProfilePageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);

  const [formData, setFormData] = useState({
    nama: 'Budi Santoso',
    email: 'budi.santoso@email.com',
    telepon: '081234567890',
    alamat: 'Jl. Sudirman No. 45, Jakarta Pusat',
    tanggalLahir: '1990-05-15',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(language === 'id' ? 'Profile berhasil diperbarui!' : 'Profile updated successfully!');
    onNavigate('profile');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] text-white py-4 px-4 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={() => onNavigate('profile')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
            {t('editProfile')}
          </h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Profile Photo Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-[#8B1538] to-[#6B0F2A] rounded-full flex items-center justify-center shadow-xl">
              <User className="w-12 h-12 text-white" />
            </div>
            <button className="absolute bottom-0 right-0 bg-[#D4AF37] hover:bg-[#B8962F] text-white p-2 rounded-full shadow-lg transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <p className={`mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('klikUntukUbah')}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
          {/* Nama Lengkap */}
          <div className="mb-4">
            <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('namaLengkap')}
            </label>
            <div className="relative">
              <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                required
                className={`w-full pl-11 pr-4 py-3 rounded-lg border ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-[#8B1538]`}
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('email')}
            </label>
            <div className="relative">
              <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full pl-11 pr-4 py-3 rounded-lg border ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-[#8B1538]`}
              />
            </div>
          </div>

          {/* Nomor Telepon */}
          <div className="mb-4">
            <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('nomorTelepon')}
            </label>
            <div className="relative">
              <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              <input
                type="tel"
                name="telepon"
                value={formData.telepon}
                onChange={handleChange}
                required
                className={`w-full pl-11 pr-4 py-3 rounded-lg border ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-[#8B1538]`}
              />
            </div>
          </div>

          {/* Tanggal Lahir */}
          <div className="mb-4">
            <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('tanggalLahir')}
            </label>
            <div className="relative">
              <Calendar className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              <input
                type="date"
                name="tanggalLahir"
                value={formData.tanggalLahir}
                onChange={handleChange}
                required
                className={`w-full pl-11 pr-4 py-3 rounded-lg border ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-white border-gray-300 text-gray-800'
                } focus:outline-none focus:ring-2 focus:ring-[#8B1538]`}
              />
            </div>
          </div>

          {/* Alamat */}
          <div className="mb-6">
            <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('alamat')}
            </label>
            <div className="relative">
              <MapPin className={`absolute left-3 top-3 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              <textarea
                name="alamat"
                value={formData.alamat}
                onChange={handleChange}
                required
                rows={3}
                className={`w-full pl-11 pr-4 py-3 rounded-lg border ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
                } focus:outline-none focus:ring-2 focus:ring-[#8B1538]`}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t('batal')}
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#8B1538] hover:bg-[#6B0F2A] text-white py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
            >
              {t('simpanPerubahan')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}