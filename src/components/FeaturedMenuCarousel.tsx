import { useRef, useState, useEffect } from 'react';
import { Star, TrendingUp } from 'lucide-react';

interface FeaturedMenuItem {
  id: number;
  rank: number;
  name: string;
  rating: number;
  price: number;
  image: string;
  orders: number;
  badge?: string;
}

interface FeaturedMenuCarouselProps {
  items: FeaturedMenuItem[];
  isDark: boolean;
  language: 'id' | 'en';
}

export function FeaturedMenuCarousel({ items, isDark, language }: FeaturedMenuCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth * 0.75; // 75% width of each card
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(index);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      {/* Carousel */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className="min-w-[75%] snap-center relative group"
          >
            <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${isDark ? 'bg-gray-800' : 'bg-white'} transition-transform duration-300 group-hover:scale-[1.02]`}>
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                {/* Badge */}
                {item.badge && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                      {item.badge}
                    </div>
                  </div>
                )}

                {/* Content at Bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg" style={{ fontFamily: 'Georgia, serif' }}>
                    {item.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Rating */}
                      <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-white font-bold text-sm">{item.rating}</span>
                      </div>
                      
                      {/* Orders Count */}
                      <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                        <span className="text-white font-semibold text-sm">
                          {item.orders}+ {language === 'id' ? 'pesanan' : 'orders'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-3">
                    <div className="inline-block bg-gradient-to-r from-[#8B1538] to-[#6B0F2A] px-4 py-2 rounded-lg">
                      <p className="text-xl font-bold text-white">
                        Rp {item.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              const container = scrollContainerRef.current;
              if (container) {
                const cardWidth = container.offsetWidth * 0.75;
                container.scrollTo({
                  left: cardWidth * index,
                  behavior: 'smooth',
                });
              }
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? 'w-8 bg-[#8B1538]'
                : isDark
                ? 'w-2 bg-gray-600'
                : 'w-2 bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}