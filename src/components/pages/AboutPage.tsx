import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Award, Users, Heart, Star, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { Language, getTranslation } from '../../utils/translations';

interface AboutPageProps {
  isDark: boolean;
  language: Language;
  onBack: () => void;
}

export function AboutPage({ isDark, language, onBack }: AboutPageProps) {
  const t = (key: keyof typeof import('../../utils/translations').translations.id) => getTranslation(language, key);
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => {
      if (observerRef.current) {
        observerRef.current.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const achievements = [
    { icon: '🏆', value: '15+', label: language === 'id' ? 'Penghargaan' : 'Awards' },
    { icon: '⭐', value: '4.9', label: 'Rating' },
    { icon: '👥', value: '50K+', label: language === 'id' ? 'Pelanggan' : 'Customers' },
    { icon: '🍽️', value: '200+', label: language === 'id' ? 'Menu Spesial' : 'Special Menus' },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: language === 'id' ? 'Kualitas Premium' : 'Premium Quality',
      desc: language === 'id' ? 'Bahan terbaik dari seluruh nusantara' : 'Best ingredients from across the archipelago',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: language === 'id' ? 'Pelayanan Terbaik' : 'Best Service',
      desc: language === 'id' ? 'Tim profesional melayani dengan sepenuh hati' : 'Professional team serves wholeheartedly',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: language === 'id' ? 'Warisan Kuliner' : 'Culinary Heritage',
      desc: language === 'id' ? 'Melestarikan cita rasa tradisional Indonesia' : 'Preserving traditional Indonesian flavors',
    },
  ];

  const timeline = [
    { year: '2015', event: language === 'id' ? 'Culinaire didirikan di Jakarta' : 'Culinaire founded in Jakarta' },
    { year: '2017', event: language === 'id' ? 'Pembukaan cabang pertama di Bandung' : 'First branch opened in Bandung' },
    { year: '2019', event: language === 'id' ? 'Penghargaan Best Indonesian Restaurant' : 'Best Indonesian Restaurant Award' },
    { year: '2021', event: language === 'id' ? 'Ekspansi ke 10 kota besar' : 'Expansion to 10 major cities' },
    { year: '2026', event: language === 'id' ? 'Aplikasi mobile & layanan digital' : 'Mobile app & digital services' },
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800',
  ];

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Fixed Header */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 
          ? isDark ? 'bg-gray-900/95 backdrop-blur-lg shadow-xl' : 'bg-white/95 backdrop-blur-lg shadow-xl'
          : 'bg-transparent'
      }`}>
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className={`p-2 rounded-xl transition-all ${
              isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
          >
            <ArrowLeft className={`w-6 h-6 ${isDark ? 'text-white' : 'text-gray-800'}`} />
          </button>
          <h1 className={`text-xl font-bold transition-opacity ${
            scrollY > 50 ? 'opacity-100' : 'opacity-0'
          } ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
            {language === 'id' ? 'Tentang Culinaire' : 'About Culinaire'}
          </h1>
        </div>
      </div>

      {/* Hero Section with Parallax */}
      <div className="relative h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200"
            alt="Culinaire Restaurant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        </div>
        
        <div className="relative h-full flex flex-col items-center justify-center px-4 text-center">
          <div
            className="transform transition-all duration-700"
            style={{
              opacity: 1 - scrollY / 400,
              transform: `translateY(${scrollY * 0.3}px)`,
            }}
          >
            <div className="mb-6">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#D4AF37] to-[#8B1538] rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🍽️</span>
              </div>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-2xl" style={{ fontFamily: 'Georgia, serif' }}>
              Culinaire
            </h1>
            <p className="text-xl text-white/90 max-w-md mx-auto leading-relaxed drop-shadow-lg">
              {language === 'id' 
                ? 'Merayakan Warisan Kuliner Indonesia dengan Sentuhan Modern & Mewah'
                : 'Celebrating Indonesian Culinary Heritage with Modern & Luxurious Touch'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4">
        {/* Achievements Section */}
        <section
          id="achievements"
          data-animate
          className={`-mt-16 relative z-10 transition-all duration-700 ${
            visibleSections.has('achievements')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-2xl p-6`}>
            <div className="grid grid-cols-4 gap-4">
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="text-center transform transition-all duration-500"
                  style={{
                    transitionDelay: `${index * 100}ms`,
                    opacity: visibleSections.has('achievements') ? 1 : 0,
                    transform: visibleSections.has('achievements') ? 'scale(1)' : 'scale(0.8)',
                  }}
                >
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <p className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {item.value}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section
          id="story"
          data-animate
          className={`mt-8 transition-all duration-700 ${
            visibleSections.has('story')
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-10'
          }`}
        >
          <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
            {language === 'id' ? 'Kisah Kami' : 'Our Story'}
          </h2>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-xl`}>
            <p className={`leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {language === 'id'
                ? 'Culinaire lahir dari kecintaan mendalam terhadap kekayaan kuliner Indonesia. Sejak 2015, kami berkomitmen menghadirkan pengalaman bersantap yang tak terlupakan dengan memadukan resep tradisional dan inovasi modern.'
                : 'Culinaire was born from a deep love for Indonesian culinary richness. Since 2015, we are committed to delivering unforgettable dining experiences by combining traditional recipes and modern innovation.'}
            </p>
            <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {language === 'id'
                ? 'Setiap hidangan kami adalah karya seni yang disiapkan oleh chef berpengalaman menggunakan bahan-bahan pilihan terbaik dari seluruh nusantara.'
                : 'Each of our dishes is a work of art prepared by experienced chefs using the finest ingredients from across the archipelago.'}
            </p>
          </div>
        </section>

        {/* Timeline Section - Horizontal Scroll */}
        <section
          id="timeline"
          data-animate
          className={`mt-8 transition-all duration-700 ${
            visibleSections.has('timeline')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
            {language === 'id' ? 'Perjalanan Kami' : 'Our Journey'}
          </h2>
          <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {language === 'id' ? '← Geser untuk melihat timeline' : '← Swipe to view timeline'}
          </p>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`min-w-[280px] snap-center ${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'} rounded-2xl p-6 shadow-xl border-l-4 border-[#D4AF37]`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B1538] to-[#6B0F2A] flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <p className="text-3xl font-bold text-[#D4AF37]">{item.year}</p>
                </div>
                <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section
          id="values"
          data-animate
          className={`mt-8 transition-all duration-700 ${
            visibleSections.has('values')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
            {language === 'id' ? 'Nilai Kami' : 'Our Values'}
          </h2>
          <div className="space-y-4">
            {values.map((value, index) => (
              <div
                key={index}
                className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-xl transform transition-all duration-500 hover:scale-105`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                  opacity: visibleSections.has('values') ? 1 : 0,
                  transform: visibleSections.has('values') 
                    ? 'translateX(0) scale(1)' 
                    : index % 2 === 0 
                      ? 'translateX(-20px) scale(0.95)' 
                      : 'translateX(20px) scale(0.95)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#8B1538] to-[#6B0F2A] text-white shadow-lg">
                    {value.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {value.title}
                    </h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {value.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section - Horizontal Scroll */}
        <section
          id="gallery"
          data-animate
          className={`mt-8 transition-all duration-700 ${
            visibleSections.has('gallery')
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95'
          }`}
        >
          <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
            {language === 'id' ? 'Galeri' : 'Gallery'}
          </h2>
          <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {language === 'id' ? '← Geser untuk melihat galeri' : '← Swipe to view gallery'}
          </p>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {gallery.map((img, index) => (
              <div
                key={index}
                className="min-w-[280px] h-64 rounded-2xl overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105"
              >
                <img src={img} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          data-animate
          className={`mt-8 mb-8 transition-all duration-700 ${
            visibleSections.has('contact')
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'} rounded-2xl p-6 shadow-2xl border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
              {language === 'id' ? 'Hubungi Kami' : 'Contact Us'}
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#8B1538]/10">
                  <MapPin className="w-6 h-6 text-[#8B1538]" />
                </div>
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {language === 'id' ? 'Alamat' : 'Address'}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Jl. Gourmet Boulevard No. 88, Jakarta
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#8B1538]/10">
                  <Phone className="w-6 h-6 text-[#8B1538]" />
                </div>
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                    {language === 'id' ? 'Telepon' : 'Phone'}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    +62 21 1234 5678
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#8B1538]/10">
                  <Mail className="w-6 h-6 text-[#8B1538]" />
                </div>
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>Email</p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    info@culinaire.id
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
