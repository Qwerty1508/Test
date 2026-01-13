import { useState, useRef } from 'react';
import { Clock, CheckCircle, XCircle, Package, MapPin, Calendar, Users } from 'lucide-react';
import { Language, getTranslation } from '../../utils/translations';

interface HistoriPageProps {
  isDark: boolean;
  language: Language;
}

interface OrderHistory {
  id: number;
  title: string;
  date: string;
  time: string;
  status: 'selesai' | 'diproses' | 'dibatalkan';
  total: number;
  items: string[];
}

interface ReservationHistory {
  id: number;
  title: string;
  date: string;
  time: string;
  status: 'selesai' | 'diproses' | 'dibatalkan';
  location: string;
  guests: number;
}

const orderHistory: OrderHistory[] = [
  {
    id: 1,
    title: 'Pesanan Makanan',
    date: '12 Januari 2026',
    time: '14:30',
    status: 'selesai',
    total: 185000,
    items: ['Rendang Sapi Premium', 'Nasi Goreng Spesial', 'Es Teh Manis'],
  },
  {
    id: 3,
    title: 'Pesanan Makanan',
    date: '8 Januari 2026',
    time: '12:15',
    status: 'diproses',
    total: 120000,
    items: ['Sate Ayam Madura', 'Mie Goreng Jawa'],
  },
  {
    id: 5,
    title: 'Pesanan Makanan',
    date: '3 Januari 2026',
    time: '20:45',
    status: 'selesai',
    total: 95000,
    items: ['Ayam Bakar Taliwang', 'Klepon'],
  },
  {
    id: 6,
    title: 'Pesanan Makanan',
    date: '1 Januari 2026',
    time: '13:20',
    status: 'selesai',
    total: 145000,
    items: ['Rendang Sapi Premium', 'Sate Ayam Madura', 'Es Jeruk'],
  },
];

const reservationHistory: ReservationHistory[] = [
  {
    id: 2,
    title: 'Reservasi Meja',
    date: '10 Januari 2026',
    time: '19:00',
    status: 'selesai',
    location: 'Meja VIP 3',
    guests: 4,
  },
  {
    id: 4,
    title: 'Reservasi Meja',
    date: '5 Januari 2026',
    time: '18:00',
    status: 'dibatalkan',
    location: 'Meja 12',
    guests: 2,
  },
  {
    id: 7,
    title: 'Reservasi Meja',
    date: '28 Desember 2025',
    time: '20:00',
    status: 'selesai',
    location: 'Meja VIP 1',
    guests: 6,
  },
];

export function HistoriPage({ isDark, language }: HistoriPageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);
  const [activeTab, setActiveTab] = useState<'orders' | 'reservations'>('orders');
  const sliderRef = useRef<HTMLDivElement>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'selesai':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'diproses':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'dibatalkan':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'selesai':
        return <CheckCircle className="w-5 h-5" />;
      case 'diproses':
        return <Clock className="w-5 h-5" />;
      case 'dibatalkan':
        return <XCircle className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'selesai':
        return t('selesai');
      case 'diproses':
        return t('diproses');
      case 'dibatalkan':
        return t('dibatalkan');
      default:
        return status;
    }
  };

  const handleTabChange = (tab: 'orders' | 'reservations') => {
    setActiveTab(tab);
    if (sliderRef.current) {
      const scrollLeft = tab === 'orders' ? 0 : sliderRef.current.offsetWidth;
      sliderRef.current.scrollTo({
        left: scrollLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollLeft = sliderRef.current.scrollLeft;
      const width = sliderRef.current.offsetWidth;
      const newTab = scrollLeft > width / 2 ? 'reservations' : 'orders';
      if (newTab !== activeTab) {
        setActiveTab(newTab);
      }
    }
  };

  const totalOrders = orderHistory.length;
  const totalReservations = reservationHistory.length;
  const completedOrders = orderHistory.filter(o => o.status === 'selesai').length;
  const completedReservations = reservationHistory.filter(r => r.status === 'selesai').length;
  const processingOrders = orderHistory.filter(o => o.status === 'diproses').length;

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] text-white py-6 px-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            {t('histori')}
          </h1>
          <p className="text-white/80">{t('riwayatPesanan')}</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-1.5 mb-6 shadow-lg`}>
          <div className="grid grid-cols-2 gap-1 relative">
            {/* Active Tab Indicator */}
            <div
              className={`absolute h-full bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] rounded-xl transition-transform duration-300 ease-out`}
              style={{
                width: '50%',
                transform: activeTab === 'orders' ? 'translateX(0%)' : 'translateX(100%)',
              }}
            />
            
            <button
              onClick={() => handleTabChange('orders')}
              className={`relative z-10 py-3 px-4 rounded-xl font-semibold transition-colors duration-300 ${
                activeTab === 'orders'
                  ? 'text-white'
                  : isDark
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Package className="w-5 h-5" />
                <span>{language === 'id' ? 'Pesanan Menu' : 'Food Orders'}</span>
              </div>
            </button>
            
            <button
              onClick={() => handleTabChange('reservations')}
              className={`relative z-10 py-3 px-4 rounded-xl font-semibold transition-colors duration-300 ${
                activeTab === 'reservations'
                  ? 'text-white'
                  : isDark
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{language === 'id' ? 'Reservasi' : 'Reservations'}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'} rounded-xl p-4 border ${isDark ? 'border-gray-700' : 'border-gray-200'} shadow-lg`}>
            <Package className="w-8 h-8 text-[#8B1538] mb-2" />
            <p className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {activeTab === 'orders' ? totalOrders : totalReservations}
            </p>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{t('totalPesanan')}</p>
          </div>
          
          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'} rounded-xl p-4 border ${isDark ? 'border-gray-700' : 'border-gray-200'} shadow-lg`}>
            <CheckCircle className="w-8 h-8 text-emerald-600 mb-2" />
            <p className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {activeTab === 'orders' ? completedOrders : completedReservations}
            </p>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{t('selesai')}</p>
          </div>
          
          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'} rounded-xl p-4 border ${isDark ? 'border-gray-700' : 'border-gray-200'} shadow-lg`}>
            <Clock className="w-8 h-8 text-amber-500 mb-2" />
            <p className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {activeTab === 'orders' ? processingOrders : 0}
            </p>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{t('diproses')}</p>
          </div>
        </div>

        {/* Swipeable Content */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Orders List */}
          <div className="min-w-full snap-center">
            <div className="space-y-3">
              {orderHistory.map((order) => (
                <div
                  key={order.id}
                  className={`${
                    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  } rounded-xl p-4 border shadow-lg hover:shadow-xl transition-all`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="p-3 rounded-xl bg-[#8B1538]/10">
                        <Package className="w-6 h-6 text-[#8B1538]" />
                      </div>
                      <div>
                        <h3 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                          {t('pesananMakanan')}
                        </h3>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {order.date} • {order.time}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {getStatusText(order.status)}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className={`${isDark ? 'bg-gray-900/50' : 'bg-gray-50'} rounded-lg p-3 mb-3`}>
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-[#8B1538] rounded-full"></div>
                          <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total Price */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                    <span className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('totalPembayaran')}
                    </span>
                    <span className="text-lg font-bold text-[#8B1538]">
                      Rp {order.total.toLocaleString('id-ID')}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-3">
                    <button className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
                      isDark 
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}>
                      {t('lihatDetail')}
                    </button>
                    {order.status === 'selesai' && (
                      <button className="flex-1 bg-[#8B1538] hover:bg-[#6B0F2A] text-white py-2 rounded-lg font-medium text-sm transition-colors">
                        {t('pesanLagi')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reservations List */}
          <div className="min-w-full snap-center pl-4">
            <div className="space-y-3">
              {reservationHistory.map((reservation) => (
                <div
                  key={reservation.id}
                  className={`${
                    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  } rounded-xl p-4 border shadow-lg hover:shadow-xl transition-all`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="p-3 rounded-xl bg-[#D4AF37]/10">
                        <MapPin className="w-6 h-6 text-[#D4AF37]" />
                      </div>
                      <div>
                        <h3 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                          {t('reservasiMeja')}
                        </h3>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {reservation.date} • {reservation.time}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(reservation.status)}`}>
                      {getStatusIcon(reservation.status)}
                      {getStatusText(reservation.status)}
                    </div>
                  </div>

                  {/* Reservation Details */}
                  <div className={`${isDark ? 'bg-gray-900/50' : 'bg-gray-50'} rounded-lg p-3 mb-3`}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#8B1538]" />
                        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {reservation.location}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#8B1538]" />
                        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {reservation.guests} {t('orang')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-3">
                    <button className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
                      isDark 
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}>
                      {t('lihatDetail')}
                    </button>
                    {reservation.status === 'selesai' && (
                      <button className="flex-1 bg-[#8B1538] hover:bg-[#6B0F2A] text-white py-2 rounded-lg font-medium text-sm transition-colors">
                        {language === 'id' ? 'Pesan Lagi' : 'Book Again'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Empty State (if no history) */}
        {((activeTab === 'orders' && orderHistory.length === 0) || 
          (activeTab === 'reservations' && reservationHistory.length === 0)) && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {t('belumAdaHistori')}
            </p>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('riwayatAkanMuncul')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
