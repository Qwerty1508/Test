import { useState } from 'react';
import { ArrowLeft, Search, ChevronDown, MessageCircle, Phone, Mail, HelpCircle } from 'lucide-react';
import { Language, getTranslation } from '../../utils/translations';

interface HelpPageProps {
  isDark: boolean;
  language: Language;
  onBack: () => void;
}

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export function HelpPage({ isDark, language, onBack }: HelpPageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: language === 'id' ? 'Semua' : 'All', icon: '📋' },
    { id: 'order', name: language === 'id' ? 'Pesanan' : 'Orders', icon: '🍽️' },
    { id: 'reservation', name: language === 'id' ? 'Reservasi' : 'Reservations', icon: '📅' },
    { id: 'payment', name: language === 'id' ? 'Pembayaran' : 'Payment', icon: '💳' },
    { id: 'account', name: language === 'id' ? 'Akun' : 'Account', icon: '👤' },
  ];

  const faqs: FAQ[] = language === 'id' ? [
    {
      question: 'Bagaimana cara memesan makanan?',
      answer: 'Anda dapat memesan makanan melalui menu "Menu" di aplikasi, pilih makanan yang diinginkan, tambahkan ke keranjang, lalu checkout untuk menyelesaikan pesanan.',
      category: 'order',
    },
    {
      question: 'Apakah bisa pesan untuk beberapa hari ke depan?',
      answer: 'Ya, Anda dapat menjadwalkan pesanan hingga 7 hari ke depan dengan memilih tanggal dan waktu pengiriman yang diinginkan.',
      category: 'order',
    },
    {
      question: 'Bagaimana cara membuat reservasi meja?',
      answer: 'Buka menu "Reservasi", pilih tanggal, waktu, dan jumlah tamu. Kemudian pilih meja yang tersedia pada layout visual, dan konfirmasi reservasi Anda.',
      category: 'reservation',
    },
    {
      question: 'Berapa lama sebelumnya saya harus reservasi?',
      answer: 'Kami merekomendasikan reservasi minimal 2 jam sebelum waktu kedatangan. Untuk grup besar (>10 orang), sebaiknya reservasi 1 hari sebelumnya.',
      category: 'reservation',
    },
    {
      question: 'Apakah bisa membatalkan reservasi?',
      answer: 'Ya, Anda dapat membatalkan reservasi hingga 1 jam sebelum waktu kedatangan melalui halaman "Histori" tanpa dikenakan biaya.',
      category: 'reservation',
    },
    {
      question: 'Metode pembayaran apa saja yang diterima?',
      answer: 'Kami menerima berbagai metode pembayaran: Transfer Bank, E-Wallet (GoPay, OVO, Dana), Kartu Kredit/Debit, dan pembayaran tunai di tempat.',
      category: 'payment',
    },
    {
      question: 'Apakah ada biaya pengiriman?',
      answer: 'Biaya pengiriman bervariasi tergantung jarak lokasi Anda. Gratis ongkir untuk pemesanan minimal Rp 100.000 dalam radius 3 km.',
      category: 'payment',
    },
    {
      question: 'Bagaimana cara mengubah profil saya?',
      answer: 'Buka menu "Profile", lalu klik tombol "Edit Profile". Anda dapat mengubah nama, email, nomor telepon, dan foto profil.',
      category: 'account',
    },
    {
      question: 'Bagaimana cara mengganti password?',
      answer: 'Di halaman Edit Profile, terdapat opsi "Ubah Password". Masukkan password lama dan password baru untuk mengubahnya.',
      category: 'account',
    },
    {
      question: 'Apakah data saya aman?',
      answer: 'Ya, kami menggunakan enkripsi SSL dan keamanan tingkat enterprise untuk melindungi semua data pribadi dan transaksi Anda.',
      category: 'account',
    },
  ] : [
    {
      question: 'How do I order food?',
      answer: 'You can order food through the "Menu" section in the app, select your desired dishes, add to cart, then checkout to complete your order.',
      category: 'order',
    },
    {
      question: 'Can I schedule orders in advance?',
      answer: 'Yes, you can schedule orders up to 7 days in advance by selecting your preferred delivery date and time.',
      category: 'order',
    },
    {
      question: 'How do I make a table reservation?',
      answer: 'Open the "Reservations" menu, select date, time, and number of guests. Then choose an available table from the visual layout and confirm your reservation.',
      category: 'reservation',
    },
    {
      question: 'How far in advance should I make a reservation?',
      answer: 'We recommend reserving at least 2 hours before arrival time. For large groups (>10 people), please book 1 day in advance.',
      category: 'reservation',
    },
    {
      question: 'Can I cancel my reservation?',
      answer: 'Yes, you can cancel reservations up to 1 hour before arrival time through the "History" page without any charges.',
      category: 'reservation',
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept various payment methods: Bank Transfer, E-Wallets (GoPay, OVO, Dana), Credit/Debit Cards, and cash payment on-site.',
      category: 'payment',
    },
    {
      question: 'Are there delivery fees?',
      answer: 'Delivery fees vary based on your location distance. Free delivery for orders above Rp 100,000 within 3 km radius.',
      category: 'payment',
    },
    {
      question: 'How do I edit my profile?',
      answer: 'Go to "Profile" menu, then click "Edit Profile" button. You can update your name, email, phone number, and profile photo.',
      category: 'account',
    },
    {
      question: 'How do I change my password?',
      answer: 'In the Edit Profile page, there is a "Change Password" option. Enter your old password and new password to update it.',
      category: 'account',
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we use SSL encryption and enterprise-grade security to protect all your personal data and transactions.',
      category: 'account',
    },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const quickActions = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: language === 'id' ? 'Live Chat' : 'Live Chat',
      desc: language === 'id' ? 'Chat dengan tim support' : 'Chat with support team',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: language === 'id' ? 'Telepon' : 'Call Us',
      desc: '+62 21 1234 5678',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      desc: 'support@culinaire.id',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] text-white pt-4 pb-8">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={onBack}
              className="p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
              {language === 'id' ? 'Pusat Bantuan' : 'Help Center'}
            </h1>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={language === 'id' ? 'Cari pertanyaan...' : 'Search questions...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-2xl ${
                isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
              } shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]`}
            />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4">
        {/* Quick Contact Actions */}
        <div className="grid grid-cols-1 gap-3 -mt-4 mb-6">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className={`bg-gradient-to-r ${action.color} text-white rounded-2xl p-4 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95`}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  {action.icon}
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-bold text-lg mb-1">{action.title}</h3>
                  <p className="text-sm text-white/80">{action.desc}</p>
                </div>
                <ChevronDown className="w-5 h-5 -rotate-90" />
              </div>
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <h2 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {language === 'id' ? 'Kategori' : 'Categories'}
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] text-white shadow-lg'
                    : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="mb-6">
          <h2 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            {language === 'id' ? 'Pertanyaan Umum' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 text-center shadow-lg`}>
                <HelpCircle className={`w-16 h-16 mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                <p className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  {language === 'id' ? 'Tidak ada hasil' : 'No results found'}
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {language === 'id' ? 'Coba kata kunci lain' : 'Try different keywords'}
                </p>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl overflow-hidden shadow-lg transition-all`}
                >
                  <button
                    onClick={() => setExpandedId(expandedId === index ? null : index)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 rounded-lg bg-[#8B1538]/10 mt-0.5">
                        <HelpCircle className="w-5 h-5 text-[#8B1538]" />
                      </div>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        {faq.question}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 transition-transform ${
                        expandedId === index ? 'rotate-180' : ''
                      } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedId === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className={`p-4 pt-0 pl-16 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Still Need Help */}
        <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'} rounded-2xl p-6 shadow-2xl border ${isDark ? 'border-gray-700' : 'border-gray-200'} mb-6`}>
          <div className="text-center">
            <div className="text-6xl mb-4">🤝</div>
            <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              {language === 'id' ? 'Masih Butuh Bantuan?' : 'Still Need Help?'}
            </h3>
            <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'id' 
                ? 'Tim support kami siap membantu Anda 24/7'
                : 'Our support team is ready to help you 24/7'}
            </p>
            <button className="w-full bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] hover:from-[#6B0F2A] hover:to-[#8B1538] text-white py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl">
              {language === 'id' ? 'Hubungi Support' : 'Contact Support'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
