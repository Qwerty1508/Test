import { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import { Language, getTranslation } from '../../utils/translations';
import { ReceiptModal } from '../ReceiptModal';
import { TableSelection } from '../TableSelection';

interface ReservasiPageProps {
  isDark: boolean;
  language: Language;
}

// Generate tables layout
const generateTables = () => {
  const tables = [];
  let tableNumber = 1;

  // Layout configuration: [capacity, count]
  const layout = [
    { capacity: 2, count: 12 },
    { capacity: 4, count: 10 },
    { capacity: 6, count: 6 },
    { capacity: 8, count: 4 },
  ];

  let row = 0;
  let col = 0;
  const maxCols = 6;

  layout.forEach(({ capacity, count }) => {
    for (let i = 0; i < count; i++) {
      // Randomly mark some tables as booked (about 30%)
      const isBooked = Math.random() < 0.3;
      
      tables.push({
        id: `table-${tableNumber}`,
        number: tableNumber,
        capacity,
        status: isBooked ? 'booked' : 'available',
        position: { row, col },
      });

      tableNumber++;
      col++;
      
      if (col >= maxCols) {
        col = 0;
        row++;
      }
    }
  });

  return tables;
};

export function ReservasiPage({ isDark, language }: ReservasiPageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(1); // 1: Select Table, 2: Fill Form
  const [tables] = useState(generateTables());
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nama: '',
    telepon: '',
    email: '',
    tanggal: '',
    waktu: '',
  });

  const selectedTable = tables.find(t => t.id === selectedTableId);

  const handleSelectTable = (tableId: string) => {
    if (tableId === selectedTableId) {
      setSelectedTableId(null);
    } else {
      // Update table status
      const updatedTables = tables.map(table => ({
        ...table,
        status: table.id === tableId ? 'selected' : table.status === 'selected' ? 'available' : table.status,
      }));
      setSelectedTableId(tableId);
    }
  };

  const handleNextStep = () => {
    if (currentStep === 1 && selectedTableId) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedTable) return;

    // Generate receipt data
    const receipt = {
      receiptNumber: `RSV-${Date.now().toString().slice(-8)}`,
      date: new Date(formData.tanggal).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      time: formData.waktu,
      customerName: formData.nama,
      customerEmail: formData.email,
      customerPhone: formData.telepon,
      tableLocation: `Meja ${selectedTable.number}`,
      guests: selectedTable.capacity,
    };
    
    setReceiptData(receipt);
    setShowReceipt(true);
    
    // Reset form and table selection
    setFormData({
      nama: '',
      telepon: '',
      email: '',
      tanggal: '',
      waktu: '',
    });
    setSelectedTableId(null);
    setCurrentStep(1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Premium Header */}
      <div className="relative bg-gradient-to-br from-[#8B1538] via-[#6B0F2A] to-[#4A0A1C] py-8 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
        
        <div className="max-w-md mx-auto relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                  {t('reservasiMeja')}
                </h1>
                <p className="text-white/80 text-sm">{t('pesanTempatAnda')}</p>
              </div>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center gap-3">
            <div className={`flex-1 h-2 rounded-full transition-all ${currentStep >= 1 ? 'bg-white' : 'bg-white/30'}`}></div>
            <div className={`flex-1 h-2 rounded-full transition-all ${currentStep >= 2 ? 'bg-white' : 'bg-white/30'}`}></div>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-white/80">1. Pilih Meja</span>
            <span className="text-xs text-white/80">2. Isi Data</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Step 1: Table Selection */}
        {currentStep === 1 && (
          <>
            {/* Premium Info Banner */}
            <div className={`${isDark ? 'bg-gradient-to-r from-amber-900/30 to-amber-800/30 border-amber-700/50' : 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200'} border-2 rounded-2xl p-4 mb-6 relative overflow-hidden`}>
              <div className="absolute top-0 right-0 opacity-10">
                <Sparkles className="w-24 h-24 text-amber-500" />
              </div>
              <div className="relative z-10 flex items-start gap-3">
                <div className="p-2 bg-amber-500/20 rounded-lg">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold mb-1 ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>
                    {language === 'id' ? 'Pilih Meja Favorit Anda' : 'Choose Your Favorite Table'}
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-amber-200/80' : 'text-amber-800'}`}>
                    {language === 'id' 
                      ? 'Semua meja VIP tersedia untuk member Platinum'
                      : 'All VIP tables available for Platinum members'}
                  </p>
                </div>
              </div>
            </div>

            {/* Table Selection Component */}
            <TableSelection
              tables={tables}
              selectedTable={selectedTableId}
              onSelectTable={handleSelectTable}
              isDark={isDark}
            />

            {/* Next Button */}
            {selectedTableId && (
              <button
                onClick={handleNextStep}
                className="w-full mt-6 bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] hover:from-[#6B0F2A] hover:to-[#4A0A1C] text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-2xl transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                {language === 'id' ? 'Lanjut ke Data Diri' : 'Continue to Personal Data'}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </>
        )}

        {/* Step 2: Form */}
        {currentStep === 2 && (
          <>
            {/* Selected Table Info */}
            <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-4 mb-6 shadow-lg`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {language === 'id' ? 'Meja Terpilih' : 'Selected Table'}
                  </p>
                  <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    Meja {selectedTable?.number} - {selectedTable?.capacity} {language === 'id' ? 'Orang' : 'Person'}
                  </p>
                </div>
                <button
                  onClick={handlePrevStep}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  {language === 'id' ? 'Ganti' : 'Change'}
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-6 mb-6`}>
              <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {t('informasiReservasi')}
              </h2>

              {/* Nama Lengkap */}
              <div className="mb-5">
                <label className={`block mb-2 font-semibold text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('namaLengkap')}
                </label>
                <div className="relative">
                  <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    required
                    placeholder={t('masukkanNama')}
                    className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500 focus:border-[#8B1538]'
                        : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-[#8B1538]'
                    } focus:outline-none transition-colors`}
                  />
                </div>
              </div>

              {/* Nomor Telepon */}
              <div className="mb-5">
                <label className={`block mb-2 font-semibold text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('nomorTelepon')}
                </label>
                <div className="relative">
                  <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    type="tel"
                    name="telepon"
                    value={formData.telepon}
                    onChange={handleChange}
                    required
                    placeholder="08xx-xxxx-xxxx"
                    className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500 focus:border-[#8B1538]'
                        : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-[#8B1538]'
                    } focus:outline-none transition-colors`}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className={`block mb-2 font-semibold text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('email')}
                </label>
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                    className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500 focus:border-[#8B1538]'
                        : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-[#8B1538]'
                    } focus:outline-none transition-colors`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Tanggal Reservasi */}
                <div>
                  <label className={`block mb-2 font-semibold text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('tanggalReservasi')}
                  </label>
                  <div className="relative">
                    <Calendar className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'} pointer-events-none`} />
                    <input
                      type="date"
                      name="tanggal"
                      value={formData.tanggal}
                      onChange={handleChange}
                      required
                      className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 ${
                        isDark
                          ? 'bg-gray-700 border-gray-600 text-white focus:border-[#8B1538]'
                          : 'bg-white border-gray-200 text-gray-800 focus:border-[#8B1538]'
                      } focus:outline-none transition-colors`}
                    />
                  </div>
                </div>

                {/* Waktu */}
                <div>
                  <label className={`block mb-2 font-semibold text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('waktu')}
                  </label>
                  <div className="relative">
                    <Clock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'} pointer-events-none`} />
                    <select
                      name="waktu"
                      value={formData.waktu}
                      onChange={handleChange}
                      required
                      className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 ${
                        isDark
                          ? 'bg-gray-700 border-gray-600 text-white focus:border-[#8B1538]'
                          : 'bg-white border-gray-200 text-gray-800 focus:border-[#8B1538]'
                      } focus:outline-none transition-colors appearance-none`}
                    >
                      <option value="">{t('pilihWaktu')}</option>
                      <option value="11:00">11:00 WIB</option>
                      <option value="12:00">12:00 WIB</option>
                      <option value="13:00">13:00 WIB</option>
                      <option value="18:00">18:00 WIB</option>
                      <option value="19:00">19:00 WIB</option>
                      <option value="20:00">20:00 WIB</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className={`px-6 py-4 rounded-xl font-bold transition-colors flex items-center gap-2 ${
                    isDark
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <ArrowLeft className="w-5 h-5" />
                  {language === 'id' ? 'Kembali' : 'Back'}
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] hover:from-[#6B0F2A] hover:to-[#4A0A1C] text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-2xl transform hover:scale-[1.02]"
                >
                  {t('kirimReservasi')}
                </button>
              </div>
            </form>
          </>
        )}

        {/* Info Section - Always visible */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
          <h3 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {t('informasiPenting')}
          </h3>
          <ul className={`space-y-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <li className="flex items-start gap-2">
              <span className="text-[#8B1538] font-bold">•</span>
              <span>{t('infoPenting1')}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8B1538] font-bold">•</span>
              <span>{t('infoPenting2')}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8B1538] font-bold">•</span>
              <span>{t('infoPenting3')}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8B1538] font-bold">•</span>
              <span>{t('infoPenting4')}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Receipt Modal */}
      {receiptData && (
        <ReceiptModal
          isOpen={showReceipt}
          onClose={() => setShowReceipt(false)}
          type="reservation"
          isDark={isDark}
          data={receiptData}
        />
      )}
    </div>
  );
}
