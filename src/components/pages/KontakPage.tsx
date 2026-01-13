import { MapPin, Mail, Phone, MessageCircle, Map } from 'lucide-react';

interface KontakPageProps {
  isDark: boolean;
}

export function KontakPage({ isDark }: KontakPageProps) {
  const handleWhatsApp = () => {
    window.open('https://wa.me/628123456789?text=Halo%20Culinaire,%20saya%20ingin%20bertanya', '_blank');
  };

  const handleMaps = () => {
    window.open('https://maps.google.com/?q=Jl.+Sudirman+No.+123+Jakarta', '_blank');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Header with Batik Pattern Background */}
      <div className="relative h-[200px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2ODIzNTk4OHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Batik Pattern"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#8B1538] to-[#6B0F2A] mix-blend-multiply"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Hubungi Kami
          </h1>
          <p className="text-white/80 text-center">Kami siap melayani Anda</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Contact Info Cards */}
        <div className="space-y-4 mb-6">
          {/* Address */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 flex items-start gap-4`}>
            <div className="bg-[#8B1538] p-3 rounded-lg">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Alamat
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Jl. Sudirman No. 123, Jakarta Pusat
                <br />
                DKI Jakarta, 10220
              </p>
            </div>
          </div>

          {/* Email */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 flex items-start gap-4`}>
            <div className="bg-[#D4AF37] p-3 rounded-lg">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Email
              </h3>
              <a
                href="mailto:info@culinaire.com"
                className="text-sm text-[#8B1538] hover:underline"
              >
                info@culinaire.com
              </a>
              <br />
              <a
                href="mailto:reservasi@culinaire.com"
                className="text-sm text-[#8B1538] hover:underline"
              >
                reservasi@culinaire.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 flex items-start gap-4`}>
            <div className="bg-emerald-600 p-3 rounded-lg">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                Nomor Telepon
              </h3>
              <a
                href="tel:+622112345678"
                className="text-sm text-[#8B1538] hover:underline"
              >
                +62 21 1234 5678
              </a>
              <br />
              <a
                href="tel:+628123456789"
                className="text-sm text-[#8B1538] hover:underline"
              >
                +62 812 3456 789 (WhatsApp)
              </a>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={handleWhatsApp}
            className="bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl shadow-lg transition-all hover:shadow-xl flex flex-col items-center gap-2"
          >
            <MessageCircle className="w-8 h-8" />
            <span className="font-semibold">Hubungi via WhatsApp</span>
          </button>
          <button
            onClick={handleMaps}
            className="bg-[#8B1538] hover:bg-[#6B0F2A] text-white py-4 rounded-xl shadow-lg transition-all hover:shadow-xl flex flex-col items-center gap-2"
          >
            <Map className="w-8 h-8" />
            <span className="font-semibold">Buka Google Maps</span>
          </button>
        </div>

        {/* Operating Hours */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 mb-6`}>
          <h3 className={`font-bold mb-4 text-lg ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Jam Operasional
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Senin - Jumat</span>
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>10:00 - 22:00</span>
            </div>
            <div className="flex justify-between">
              <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Sabtu - Minggu</span>
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>09:00 - 23:00</span>
            </div>
            <div className="flex justify-between">
              <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Hari Libur Nasional</span>
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>09:00 - 22:00</span>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-[#8B1538] to-[#6B0F2A]'} rounded-xl shadow-lg p-6 text-white`}>
          <h3 className="font-bold mb-4 text-lg">Ikuti Kami</h3>
          <div className="grid grid-cols-4 gap-3">
            <button className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors">
              <div className="text-2xl">📘</div>
              <div className="text-xs mt-1">Facebook</div>
            </button>
            <button className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors">
              <div className="text-2xl">📷</div>
              <div className="text-xs mt-1">Instagram</div>
            </button>
            <button className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors">
              <div className="text-2xl">🐦</div>
              <div className="text-xs mt-1">Twitter</div>
            </button>
            <button className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors">
              <div className="text-2xl">▶️</div>
              <div className="text-xs mt-1">YouTube</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
