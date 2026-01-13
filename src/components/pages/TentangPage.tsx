import { Award, Users, Heart, TrendingUp } from 'lucide-react';

interface TentangPageProps {
  isDark: boolean;
}

export function TentangPage({ isDark }: TentangPageProps) {
  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} pb-24`}>
      {/* Hero Image */}
      <div className="relative h-[300px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1744776411214-31209006a0f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY4MjI3MjY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Restaurant Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white text-center px-4" style={{ fontFamily: 'Georgia, serif' }}>
            Perjalanan Rasa Kami
          </h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Story Section */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 mb-6`}>
          <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`} style={{ fontFamily: 'Georgia, serif' }}>
            Tentang Culinaire
          </h2>
          <p className={`mb-4 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Culinaire lahir dari cinta mendalam terhadap kuliner tradisional Indonesia yang dipadu dengan sentuhan modern dan mewah. 
            Sejak tahun 2015, kami telah menghadirkan pengalaman bersantap yang tak terlupakan bagi ribuan pelanggan setia.
          </p>
          <p className={`mb-4 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Setiap hidangan kami adalah hasil dari riset mendalam, pemilihan bahan premium, dan keahlian chef berpengalaman 
            yang telah mengabdikan hidupnya untuk seni kuliner.
          </p>
          <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Kami percaya bahwa makanan bukan hanya sekadar nutrisi, tetapi juga cerita, budaya, dan kenangan yang tercipta 
            di setiap suapan.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 mb-6`}>
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Visi & Misi
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className={`font-bold mb-2 text-[#8B1538]`}>Visi</h3>
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Menjadi restoran kuliner Indonesia terkemuka yang menghadirkan pengalaman bersantap kelas dunia 
                dengan tetap mempertahankan keaslian rasa tradisional.
              </p>
            </div>
            <div>
              <h3 className={`font-bold mb-2 text-[#8B1538]`}>Misi</h3>
              <ul className={`list-disc list-inside space-y-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <li>Menyajikan hidangan berkualitas dengan bahan pilihan terbaik</li>
                <li>Memberikan pelayanan prima dan pengalaman berkesan</li>
                <li>Melestarikan warisan kuliner Indonesia</li>
                <li>Berinovasi dalam setiap kreasi menu</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 text-center`}>
            <Award className="w-10 h-10 text-[#D4AF37] mx-auto mb-2" />
            <div className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>15+</div>
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Penghargaan</div>
          </div>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 text-center`}>
            <Users className="w-10 h-10 text-[#8B1538] mx-auto mb-2" />
            <div className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>50K+</div>
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Pelanggan Puas</div>
          </div>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 text-center`}>
            <Heart className="w-10 h-10 text-red-500 mx-auto mb-2" />
            <div className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>100+</div>
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Menu Spesial</div>
          </div>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-5 text-center`}>
            <TrendingUp className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <div className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-800'}`}>9</div>
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Tahun Berpengalaman</div>
          </div>
        </div>

        {/* Philosophy */}
        <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-[#8B1538] to-[#6B0F2A]'} rounded-xl shadow-lg p-6 text-white`}>
          <h2 className="text-xl font-bold mb-3">Filosofi Kami</h2>
          <p className="leading-relaxed text-white/90">
            "Setiap hidangan adalah karya seni, setiap rasa adalah cerita, dan setiap pengalaman bersantap 
            adalah kenangan yang akan terus terukir."
          </p>
          <div className="mt-4 text-right">
            <p className="font-semibold">- Chef Budi Santoso</p>
            <p className="text-sm text-white/70">Pendiri Culinaire</p>
          </div>
        </div>
      </div>
    </div>
  );
}
