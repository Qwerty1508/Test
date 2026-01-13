import { X, Check, Calendar, Clock, Users, MapPin, Package } from 'lucide-react';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'reservation' | 'order';
  isDark: boolean;
  data: {
    receiptNumber: string;
    date: string;
    time: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    // For reservation
    tableLocation?: string;
    guests?: number;
    // For order
    items?: { name: string; quantity: number; price: number }[];
    total?: number;
  };
}

export function ReceiptModal({ isOpen, onClose, type, isDark, data }: ReceiptModalProps) {
  if (!isOpen) return null;

  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div
          className={`${
            isDark ? 'bg-gray-900' : 'bg-white'
          } rounded-2xl max-w-md w-full shadow-2xl overflow-hidden`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                {type === 'reservation' ? 'Reservasi Berhasil!' : 'Pesanan Berhasil!'}
              </h2>
              <p className="text-white/80 text-sm">
                {type === 'reservation' ? 'Meja Anda telah dipesan' : 'Terima kasih atas pesanan Anda'}
              </p>
            </div>
          </div>

          {/* Receipt Content */}
          <div className="p-6">
            {/* Restaurant Info */}
            <div className="text-center mb-6 pb-6 border-b-2 border-dashed border-gray-300 dark:border-gray-700">
              <h3 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
                Culinaire.
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Jl. Sudirman No. 123, Jakarta Pusat
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Tel: +62 21 1234 5678
              </p>
            </div>

            {/* Receipt Number */}
            <div className={`bg-gradient-to-r from-[#8B1538]/10 to-[#D4AF37]/10 rounded-lg p-4 mb-6`}>
              <p className={`text-xs font-medium mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {type === 'reservation' ? 'Kode Reservasi' : 'Nomor Pesanan'}
              </p>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
                {data.receiptNumber}
              </p>
            </div>

            {/* Customer Details */}
            <div className="mb-6">
              <h4 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Detail Pelanggan
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Nama</span>
                  <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {data.customerName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Email</span>
                  <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {data.customerEmail}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Telepon</span>
                  <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {data.customerPhone}
                  </span>
                </div>
              </div>
            </div>

            {/* Reservation or Order Details */}
            {type === 'reservation' ? (
              <div className="mb-6 pb-6 border-b-2 border-dashed border-gray-300 dark:border-gray-700">
                <h4 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Detail Reservasi
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#8B1538]" />
                    <div>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Tanggal</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{data.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#8B1538]" />
                    <div>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Waktu</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{data.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#8B1538]" />
                    <div>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Lokasi Meja</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{data.tableLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-[#8B1538]" />
                    <div>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Jumlah Tamu</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{data.guests} Orang</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-6 pb-6 border-b-2 border-dashed border-gray-300 dark:border-gray-700">
                <h4 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Detail Pesanan
                </h4>
                <div className="space-y-2 mb-4">
                  {data.items?.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <div className="flex-1">
                        <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{item.name}</p>
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.quantity}x</p>
                      </div>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        Rp {item.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-300 dark:border-gray-700">
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Total</span>
                  <span className="text-xl font-bold text-[#8B1538]">
                    Rp {data.total?.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="text-center">
              <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Dicetak pada: {currentDate}
              </p>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`} style={{ fontFamily: 'Georgia, serif' }}>
                Terima kasih telah memilih Culinaire
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                ✦ Pengalaman Kuliner yang Tak Terlupakan ✦
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={onClose}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Tutup
              </button>
              <button className="flex-1 bg-[#8B1538] hover:bg-[#6B0F2A] text-white py-3 rounded-lg font-semibold transition-all">
                Simpan Struk
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
