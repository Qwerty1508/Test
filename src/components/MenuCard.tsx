import { Star, Plus } from 'lucide-react';

interface MenuCardProps {
  image: string;
  name: string;
  rating: number;
  price: number;
  isDark: boolean;
}

export function MenuCard({ image, name, rating, price, isDark }: MenuCardProps) {
  return (
    <div className={`rounded-xl overflow-hidden shadow-lg transition-transform hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="relative h-40">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>{name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
          <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#8B1538] font-bold">Rp {price.toLocaleString('id-ID')}</span>
          <button className="bg-[#8B1538] hover:bg-[#6B0F2A] text-white p-2 rounded-lg transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
