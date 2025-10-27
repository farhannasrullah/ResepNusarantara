// src/main.jsx
import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import SplashScreen from './pages/SplashScreen';
import HomePage from './pages/HomePage';
import MakananPage from './pages/MakananPage';
import MinumanPage from './pages/MinumanPage';
import ProfilePage from './pages/ProfilePage';
import DetailPage from './pages/DetailPage';
import FavoritePage from './pages/FavoritePage';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import './index.css'
import PWABadge from './PWABadge';

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null); // { recipe, category, fromPage }
  // favoritesMap: Map key -> { key, category, recipe }
  const [favoritesMap, setFavoritesMap] = useState(() => {
    try {
      const raw = localStorage.getItem('favorites_v1');
      if (!raw) return new Map();
      const arr = JSON.parse(raw);
      return new Map(arr.map(item => [item.key, item]));
    } catch {
      return new Map();
    }
  });

  useEffect(() => {
    try {
      const arr = Array.from(favoritesMap.values());
      localStorage.setItem('favorites_v1', JSON.stringify(arr));
    } catch (e) {
      console.warn('Failed to save favorites', e);
    }
  }, [favoritesMap]);

  const handleSplashComplete = () => setShowSplash(false);

  // helper key
  const makeKey = (category, recipe) => `${category}-${recipe.id}`;

  const toggleFavorite = (recipe, category) => {
    const key = makeKey(category, recipe);
    setFavoritesMap(prev => {
      const next = new Map(prev);
      if (next.has(key)) next.delete(key);
      else next.set(key, { key, category, recipe });
      return next;
    });
  };

  // Always call this to open detail — ensures category stored
  const handleOpenDetail = (recipe, category) => {
    setSelectedRecipe({ recipe, category, fromPage: currentPage });
    setCurrentPage('detail');
  };

  const handleNavigation = (page) => {
    // when navigating away, clear selectedRecipe unless going to detail/favorites
    if (page !== 'detail') setSelectedRecipe(null);
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onOpenDetail={handleOpenDetail}
            onShowAllMakanan={() => handleNavigation('makanan')}
            onShowAllMinuman={() => handleNavigation('minuman')}
            onToggleFavorite={toggleFavorite}
            favoritesMap={favoritesMap}
          />
        );
      case 'makanan':
        return (
          <MakananPage
            onOpenDetail={(recipe) => handleOpenDetail(recipe, 'makanan')}
            onToggleFavorite={(recipe) => toggleFavorite(recipe, 'makanan')}
            favoritesMap={favoritesMap}
          />
        );
      case 'minuman':
        return (
          <MinumanPage
            onOpenDetail={(recipe) => handleOpenDetail(recipe, 'minuman')}
            onToggleFavorite={(recipe) => toggleFavorite(recipe, 'minuman')}
            favoritesMap={favoritesMap}
          />
        );
      case 'favorites':
        return (
          <FavoritePage
            favorites={Array.from(favoritesMap.values())}
            onOpenDetail={handleOpenDetail}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'detail':
        return (
          <DetailPage
            recipe={selectedRecipe?.recipe}
            category={selectedRecipe?.category}
            onBack={() => {
              // kembali ke fromPage jika ada, else ke kategori page, else home
              const dest = selectedRecipe?.fromPage || selectedRecipe?.category || 'home';
              setSelectedRecipe(null);
              setCurrentPage(dest);
            }}
            onToggleFavorite={toggleFavorite}
            favoritesMap={favoritesMap}
          />
        );
      case 'profile':
        return <ProfilePage />;
      default:
        return (
          <HomePage
            onOpenDetail={handleOpenDetail}
            onShowAllMakanan={() => handleNavigation('makanan')}
            onShowAllMinuman={() => handleNavigation('minuman')}
            onToggleFavorite={toggleFavorite}
            favoritesMap={favoritesMap}
          />
        );
    }
  };

  if (showSplash) return <SplashScreen onComplete={handleSplashComplete} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="min-h-screen">
        {renderCurrentPage()}
      </main>
      <MobileNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>,
);
