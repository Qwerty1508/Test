import { Search, Bell, ChevronRight, Zap, UtensilsCrossed, CalendarCheck, Star, Award, TrendingUp, Gift, Percent, Crown, Sparkles } from 'lucide-react';
import { MenuCard } from '../MenuCard';
import { Language, getTranslation } from '../../utils/translations';
import { FeaturedMenuCarousel } from '../FeaturedMenuCarousel';

interface BerandaPageProps {
  isDark: boolean;
  onNavigate: (page: string) => void;
  language: Language;
}

const featuredMenuItems = [
  {
    id: 1,
    rank: 1,
    name: 'Rendang Sapi Premium',
    rating: 5.0,
    price: 85000,
    image: 'https://images.unsplash.com/photo-1688084546323-fcd3f9d8389b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwcmVuZGFuZ3xlbnwxfHx8fDE3NjgyOTgxMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    orders: 2450,
    badge: 'Best Seller',
  },
  {
    id: 2,
    rank: 2,
    name: 'Sate Ayam Madura',
    rating: 4.9,
    price: 55000,
    image: 'https://images.unsplash.com/photo-1689997122000-c94449288dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2F0YXl8ZW58MXx8fHwxNzY4Mjk4MTA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    orders: 1820,
    badge: 'Trending',
  },
  {
    id: 3,
    rank: 3,
    name: 'Nasi Goreng Spesial',
    rating: 4.8,
    price: 45000,
    image: 'https://images.unsplash.com/photo-1680674814945-7945d913319c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwbmFzaSUyMGdvcmVuZ3xlbnwxfHx8fDE3NjgyMTAzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    orders: 1520,
  },
  {
    id: 4,
    rank: 4,
    name: 'Ayam Bakar Taliwang',
    rating: 4.8,
    price: 65000,
    image: 'https://images.unsplash.com/photo-1708597525178-6c302364f37c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMGFzaWFufGVufDF8fHx8MTc2ODI5ODExM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    orders: 1340,
  },
  {
    id: 5,
    rank: 5,
    name: 'Mie Goreng Jawa',
    rating: 4.7,
    price: 40000,
    image: 'https://images.unsplash.com/photo-1680675494363-75bbf9838a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWUlMjBnb3JlbmclMjBpbmRvbmVzaWFufGVufDF8fHx8MTc2ODI5ODExMnww&ixlib=rb-4.1.0&q=80&w=1080',
    orders: 1180,
  },
];

const menuUnggulan = [
  {
    id: 1,
    name: 'Rendang Sapi Premium',
    rating: 5,
    price: 85000,
    image: 'https://images.unsplash.com/photo-1688084546323-fcd3f9d8389b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwcmVuZGFuZ3xlbnwxfHx8fDE3NjgyOTgxMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: 'Nasi Goreng Spesial',
    rating: 4.8,
    price: 45000,
    image: 'https://images.unsplash.com/photo-1680674814945-7945d913319c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwbmFzaSUyMGdvcmVuZ3xlbnwxfHx8fDE3NjgyMTAzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    name: 'Sate Ayam Madura',
    rating: 4.9,
    price: 55000,
    image: 'https://images.unsplash.com/photo-1689997122000-c94449288dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2F0YXl8ZW58MXx8fHwxNzY4Mjk4MTA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    name: 'Mie Goreng Jawa',
    rating: 4.7,
    price: 40000,
    image: 'https://images.unsplash.com/photo-1680675494363-75bbf9838a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWUlMjBnb3JlbmclMjBpbmRvbmVzaWFufGVufDF8fHx8MTc2ODI5ODExMnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const banners = [
  {
    id: 1,
    title: 'Diskon 30% Hari Ini!',
    subtitle: 'Untuk semua menu pilihan',
    color: 'from-[#8B1538] to-[#6B0F2A]',
    image: 'https://images.unsplash.com/photo-1623461317265-4bec46efb4d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBiYW5uZXJ8ZW58MXx8fHwxNzY4MjIyNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    title: 'Member Platinum',
    subtitle: 'Nikmati benefit eksklusif',
    color: 'from-purple-600 to-purple-700',
    image: 'https://images.unsplash.com/photo-1747985707826-44478cf0c8bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwcHJvbW8lMjBiYW5uZXJ8ZW58MXx8fHwxNzY4Mjk4ODM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function BerandaPage({ isDark, onNavigate, language }: BerandaPageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Top Bar */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} sticky top-0 z-30 shadow-sm`}>
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
                Culinaire.
              </h1>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'id' ? 'Dine In • Take Away' : 'Dine In • Take Away'}
              </p>
            </div>
            <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <Bell className={`w-6 h-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>
          </div>

          {/* Search Bar */}
          <div onClick={() => onNavigate('menu')} className={`flex items-center gap-3 ${isDark ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl px-4 py-3 cursor-pointer hover:shadow-md transition-shadow`}>
            <Search className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
            <span className={`flex-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('cariMenuFavorit')}</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-4">
        {/* Membership Card */}
        <div className="mb-6 bg-gradient-to-br from-[#8B1538] via-[#6B0F2A] to-[#4A0A1C] rounded-2xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-[#D4AF37]" />
                <span className="text-[#D4AF37] font-bold">PLATINUM MEMBER</span>
              </div>
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <p className="text-white/80 text-sm mb-1">Budi Santoso</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-white">1,250</p>
                <p className="text-white/60 text-xs">Points Available</p>
              </div>
              <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-semibold backdrop-blur-sm transition-colors">
                {language === 'id' ? 'Tukar Poin' : 'Redeem Points'}
              </button>
            </div>
          </div>
        </div>

        {/* Banner Slider */}
        <div className="mb-6">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className="min-w-[85%] snap-center relative rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="relative h-40">
                  <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} opacity-90`}></div>
                  <div className="absolute inset-0 flex flex-col justify-center px-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{banner.title}</h3>
                    <p className="text-sm text-white/90 mb-3">{banner.subtitle}</p>
                    <button className="bg-white text-[#8B1538] px-4 py-2 rounded-lg font-semibold text-sm w-fit hover:bg-gray-100 transition-colors">
                      {t('pesanSekarang')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Services */}
        <div className="mb-6">
          <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {language === 'id' ? 'Layanan Cepat' : 'Quick Services'}
          </h3>
          <div className="grid grid-cols-4 gap-3">
            <button onClick={() => onNavigate('menu')} className="flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-gradient-to-br from-[#8B1538] to-[#6B0F2A] rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <UtensilsCrossed className="w-8 h-8 text-white" />
              </div>
              <span className={`text-xs font-medium text-center ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('pesanMenu')}
              </span>
            </button>

            <button onClick={() => onNavigate('reservasi')} className="flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <CalendarCheck className="w-8 h-8 text-white" />
              </div>
              <span className={`text-xs font-medium text-center ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('reservasi')}
              </span>
            </button>

            <button onClick={() => onNavigate('menu')} className="flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <Percent className="w-8 h-8 text-white" />
              </div>
              <span className={`text-xs font-medium text-center ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('promo')}
              </span>
            </button>

            <button onClick={() => onNavigate('menu')} className="flex flex-col items-center gap-2">
              <div className="w-full aspect-square bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <span className={`text-xs font-medium text-center ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Voucher
              </span>
            </button>
          </div>
        </div>

        {/* Live Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 to-blue-100'} rounded-xl p-4 border ${isDark ? 'border-gray-700' : 'border-blue-200'}`}>
            <Award className="w-8 h-8 text-[#D4AF37] mb-2" />
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>{t('rating')}</p>
            <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>4.9 ⭐</p>
          </div>

          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-emerald-50 to-emerald-100'} rounded-xl p-4 border ${isDark ? 'border-gray-700' : 'border-emerald-200'}`}>
            <TrendingUp className="w-8 h-8 text-emerald-600 mb-2" />
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>{language === 'id' ? 'Hari Ini' : 'Today'}</p>
            <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>342+</p>
          </div>

          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-amber-50 to-amber-100'} rounded-xl p-4 border ${isDark ? 'border-gray-700' : 'border-amber-200'}`}>
            <Star className="w-8 h-8 text-amber-500 mb-2" />
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>{language === 'id' ? 'Favorit' : 'Popular'}</p>
            <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Best</p>
          </div>
        </div>

        {/* Special Offer */}
        <div className={`${isDark ? 'bg-gradient-to-r from-[#8B1538] to-[#6B0F2A]' : 'bg-gradient-to-r from-[#8B1538] to-[#6B0F2A]'} rounded-2xl p-6 mb-6 shadow-xl relative overflow-hidden`}>
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex-1">
              <div className="inline-block bg-[#D4AF37] text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                ⚡ {t('flashSale')}
              </div>
              <h3 className="text-white text-xl font-bold mb-1">{t('diskonHingga')}</h3>
              <p className="text-white/80 text-sm mb-3">{t('khususHariIni')}</p>
              <button onClick={() => onNavigate('menu')} className="bg-white text-[#8B1538] px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors">
                {t('lihatMenu')}
              </button>
            </div>
            <div className="text-6xl">🔥</div>
          </div>
        </div>

        {/* Menu Unggulan */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
                {language === 'id' ? 'Menu Paling Populer' : 'Most Popular Menu'}
              </h2>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'id' ? 'Berdasarkan pesanan terbanyak' : 'Based on most orders'}
              </p>
            </div>
            <button onClick={() => onNavigate('menu')} className="text-[#8B1538] flex items-center gap-1 text-sm font-semibold hover:underline">
              {t('lihatSemua')}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <FeaturedMenuCarousel items={featuredMenuItems} isDark={isDark} language={language} />
        </div>

        {/* Why Choose Us */}
        <div className="mb-6">
          <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {language === 'id' ? 'Mengapa Culinaire?' : 'Why Culinaire?'}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} p-4 rounded-xl shadow-md`}>
              <div className="text-3xl mb-2">🍽️</div>
              <h4 className={`font-bold mb-1 text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {language === 'id' ? 'Bahan Premium' : 'Premium Ingredients'}
              </h4>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'id' ? 'Kualitas terjamin' : 'Quality guaranteed'}
              </p>
            </div>
            
            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} p-4 rounded-xl shadow-md`}>
              <div className="text-3xl mb-2">👨‍🍳</div>
              <h4 className={`font-bold mb-1 text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {language === 'id' ? 'Chef Ahli' : 'Expert Chef'}
              </h4>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'id' ? '20+ tahun' : '20+ years'}
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg text-center`}>
          <div className="text-5xl mb-3">✨</div>
          <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {t('pengalamanKuliner')}
          </h3>
          <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('chefBerpengalaman')}
          </p>
          <button onClick={() => onNavigate('reservasi')} className="bg-[#8B1538] hover:bg-[#6B0F2A] text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg">
            {t('reservasiSekarang')}
          </button>
        </div>
      </div>
    </div>
  );
}