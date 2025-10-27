import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SplashScreen from './pages/SplashScreen';
import HomePage from './pages/HomePage';
import MakananPage from './pages/MakananPage';
import MinumanPage from './pages/MinumanPage';
import ProfilePage from './pages/ProfilePage';
import DetailPage from './pages/DetailPage';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import './index.css';
import PWABadge from './PWABadge';

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // 🔹 Navigasi antar halaman utama
  const handleNavigation = (page) => {
    setSelectedRecipe(null); // ✅ pastikan detail direset saat pindah halaman
    setCurrentPage(page);
  };

  // 🔹 Ketika user klik kartu resep
  const handleOpenDetail = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentPage('detail');
  };

  // 🔹 Render halaman berdasarkan state
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onOpenDetail={handleOpenDetail} />;
      case 'makanan':
        return <MakananPage onOpenDetail={handleOpenDetail} />;
      case 'minuman':
        return <MinumanPage onOpenDetail={handleOpenDetail} />;
      case 'profile':
        return <ProfilePage />;
      case 'detail':
        return <DetailPage recipe={selectedRecipe} onBack={() => setCurrentPage('home')} />;
      default:
        return <HomePage onOpenDetail={handleOpenDetail} />;
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Navbar */}
      <DesktopNavbar currentPage={currentPage} onNavigate={handleNavigation} />

      {/* Halaman Utama */}
      <main className="min-h-screen">
        {renderCurrentPage()}
      </main>

      {/* Mobile Navbar */}
      <MobileNavbar currentPage={currentPage} onNavigate={handleNavigation} />

      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);
