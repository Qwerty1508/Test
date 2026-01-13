import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { BerandaPage } from './components/pages/BerandaPage';
import { MenuPage } from './components/pages/MenuPage';
import { ReservasiPage } from './components/pages/ReservasiPage';
import { HistoriPage } from './components/pages/HistoriPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { EditProfilePage } from './components/pages/EditProfilePage';
import { AboutPage } from './components/pages/AboutPage';
import { HelpPage } from './components/pages/HelpPage';
import { Language } from './utils/translations';

export default function App() {
  const [currentPage, setCurrentPage] = useState('beranda');
  const [isDark, setIsDark] = useState(false);
  const [language, setLanguage] = useState<Language>('id');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'beranda':
        return <BerandaPage isDark={isDark} onNavigate={handleNavigate} language={language} />;
      case 'menu':
        return <MenuPage isDark={isDark} language={language} />;
      case 'reservasi':
        return <ReservasiPage isDark={isDark} language={language} />;
      case 'histori':
        return <HistoriPage isDark={isDark} language={language} />;
      case 'profile':
        return (
          <ProfilePage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={handleNavigate}
            language={language}
            onToggleLanguage={toggleLanguage}
          />
        );
      case 'edit-profile':
        return <EditProfilePage isDark={isDark} onNavigate={handleNavigate} language={language} />;
      case 'about':
        return <AboutPage isDark={isDark} language={language} onBack={() => handleNavigate('profile')} />;
      case 'help':
        return <HelpPage isDark={isDark} language={language} onBack={() => handleNavigate('profile')} />;
      default:
        return <BerandaPage isDark={isDark} onNavigate={handleNavigate} language={language} />;
    }
  };

  return (
    <div className={`${isDark ? 'bg-gray-900' : 'bg-[#F5F1E8]'} transition-colors duration-300`}>
      {/* Page Content with Transition */}
      <div className="transition-opacity duration-300">
        {renderPage()}
      </div>

      {/* Bottom Navigation - Hide on edit-profile page */}
      {currentPage !== 'edit-profile' && currentPage !== 'about' && currentPage !== 'help' && (
        <BottomNav currentPage={currentPage} onNavigate={handleNavigate} isDark={isDark} language={language} />
      )}
    </div>
  );
}