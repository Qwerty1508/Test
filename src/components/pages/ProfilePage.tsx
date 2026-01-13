import { ChevronRight, User, Moon, Sun, Globe, Phone, Mail, MapPin, Info, HelpCircle, Shield, LogOut, Edit, Crown, Gift, Star } from 'lucide-react';
import { Language, getTranslation } from '../../utils/translations';

interface ProfilePageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: string) => void;
  language: Language;
  onToggleLanguage: () => void;
}

export function ProfilePage({ isDark, onToggleTheme, onNavigate, language, onToggleLanguage }: ProfilePageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Premium Header */}
      <div className="relative bg-gradient-to-br from-[#8B1538] via-[#6B0F2A] to-[#4A0A1C] pt-8 pb-24 px-4 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
        
        <div className="max-w-md mx-auto relative z-10">
          <h1 className="text-xl font-bold mb-8 text-white" style={{ fontFamily: 'Georgia, serif' }}>
            {t('profile')}
          </h1>
          
          {/* Profile Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#B8962F] rounded-full flex items-center justify-center shadow-xl">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#D4AF37] rounded-full p-1.5 shadow-lg">
                  <Crown className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-white">Budi Santoso</h2>
                </div>
                <p className="text-white/70 text-sm mb-2">budi.santoso@email.com</p>
                <div className="inline-flex items-center gap-1 bg-[#D4AF37]/20 px-3 py-1 rounded-full">
                  <Star className="w-3 h-3 text-[#D4AF37]" />
                  <span className="text-xs font-semibold text-[#D4AF37]">PLATINUM MEMBER</span>
                </div>
              </div>
              <button 
                onClick={() => onNavigate('edit-profile')}
                className="bg-white/20 hover:bg-white/30 p-3 rounded-xl transition-all backdrop-blur-sm"
              >
                <Edit className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-white mb-1">1,250</p>
                <p className="text-xs text-white/60">{language === 'id' ? 'Poin' : 'Points'}</p>
              </div>
              <div className="text-center border-x border-white/20">
                <p className="text-2xl font-bold text-white mb-1">24</p>
                <p className="text-xs text-white/60">{language === 'id' ? 'Pesanan' : 'Orders'}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white mb-1">3</p>
                <p className="text-xs text-white/60">{language === 'id' ? 'Voucher' : 'Vouchers'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-16 relative z-20">
        {/* Quick Access Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all flex items-center gap-3`}>
            <div className="bg-[#8B1538]/10 p-3 rounded-xl">
              <Gift className="w-6 h-6 text-[#8B1538]" />
            </div>
            <div className="text-left">
              <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>3</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'id' ? 'Voucher Aktif' : 'Active Vouchers'}
              </p>
            </div>
          </button>

          <button className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all flex items-center gap-3`}>
            <div className="bg-amber-500/10 p-3 rounded-xl">
              <Star className="w-6 h-6 text-amber-500" />
            </div>
            <div className="text-left">
              <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>4.9</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'id' ? 'Rating Anda' : 'Your Rating'}
              </p>
            </div>
          </button>
        </div>

        {/* Settings Section */}
        <div className="space-y-3 mb-6">
          {/* Appearance Settings */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg overflow-hidden`}>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {t('pengaturanTampilan')}
              </h3>
            </div>
            
            {/* Theme Toggle */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                {isDark ? (
                  <div className="p-2 bg-indigo-500/10 rounded-lg">
                    <Moon className="w-5 h-5 text-indigo-500" />
                  </div>
                ) : (
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <Sun className="w-5 h-5 text-amber-500" />
                  </div>
                )}
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {isDark ? t('modeGelap') : t('modeTerang')}
                </span>
              </div>
              <button
                onClick={onToggleTheme}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  isDark ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform shadow-lg ${
                    isDark ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Language Toggle */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {t('bahasa')}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {language === 'id' ? t('indonesia') : t('english')}
                  </p>
                </div>
              </div>
              <button
                onClick={onToggleLanguage}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  language === 'en' ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform shadow-lg ${
                    language === 'en' ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg overflow-hidden`}>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {t('hubungiKami')}
              </h3>
            </div>
            
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <Phone className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-left">
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {t('telepon')}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    +62 21 1234 5678
                  </p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {t('email')}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    info@culinaire.com
                  </p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500/10 rounded-lg">
                  <MapPin className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-left">
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {t('alamat')}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Jl. Sudirman No. 123, Jakarta
                  </p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>
          </div>

          {/* About & Help */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg overflow-hidden`}>
            <button 
              onClick={() => onNavigate('about')}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border-b border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <Info className="w-5 h-5 text-purple-600" />
                </div>
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {t('tentangCulinaire')}
                </span>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>

            <button 
              onClick={() => onNavigate('help')}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border-b border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <HelpCircle className="w-5 h-5 text-orange-600" />
                </div>
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {t('pusatBantuan')}
                </span>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {t('kebijakanPrivasi')}
                </span>
              </div>
              <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            </button>
          </div>

          {/* Logout Button */}
          <button className={`w-full ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-4 flex items-center justify-center gap-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors`}>
            <LogOut className="w-5 h-5 text-red-600" />
            <span className="font-bold text-red-600">{t('keluar')}</span>
          </button>
        </div>

        {/* App Version */}
        <div className="text-center pb-4">
          <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Culinaire v1.0.0
          </p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-500'}`} style={{ fontFamily: 'Georgia, serif' }}>
            Premium Dining Experience
          </p>
        </div>
      </div>
    </div>
  );
}