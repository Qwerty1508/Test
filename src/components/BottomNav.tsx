import { useEffect, useRef, useState } from 'react';
import { Home, UtensilsCrossed, CalendarCheck, Clock, User } from 'lucide-react';
import { Language, getTranslation } from '../utils/translations';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isDark: boolean;
  language: Language;
}

export function BottomNav({ currentPage, onNavigate, isDark, language }: BottomNavProps) {
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const navItems = [
    { id: 'beranda', label: getTranslation(language, 'beranda'), icon: Home },
    { id: 'menu', label: getTranslation(language, 'menu'), icon: UtensilsCrossed },
    { id: 'reservasi', label: getTranslation(language, 'reservasi'), icon: CalendarCheck },
    { id: 'histori', label: getTranslation(language, 'histori'), icon: Clock },
    { id: 'profile', label: getTranslation(language, 'profile'), icon: User },
  ];

  useEffect(() => {
    const activeButton = buttonRefs.current[currentPage];
    const navContainer = navRef.current;
    
    if (activeButton && navContainer) {
      const navRect = navContainer.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      
      setIndicatorStyle({
        left: buttonRect.left - navRect.left,
        width: buttonRect.width,
      });
    }
  }, [currentPage]);

  return (
    <nav className={`fixed bottom-0 left-0 right-0 ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-t shadow-lg z-40`}>
      <div className="max-w-md mx-auto px-2 py-2 relative" ref={navRef}>
        {/* Animated Indicator */}
        <div
          className="absolute top-0 h-1 bg-[#8B1538] transition-all duration-300 ease-out rounded-full"
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
          }}
        />
        
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => (buttonRefs.current[item.id] = el)}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-[#8B1538] scale-110'
                    : isDark
                    ? 'text-gray-400 hover:text-gray-200'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className={`w-6 h-6 transition-all duration-300 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className={`text-xs font-medium transition-all duration-300 ${isActive ? 'font-bold' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
