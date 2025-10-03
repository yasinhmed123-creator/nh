
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Ad, User, Page } from './types';
import { ADS } from './constants';
import Header from './components/Header';
import HomePage from './components/HomePage';
import AdDetailsPage from './components/AdDetailsPage';
import PostAdPage from './components/PostAdPage';
import FavoritesPage from './components/FavoritesPage';
import SellerPage from './components/SellerPage';

type Theme = 'light' | 'dark';
export const ThemeContext = React.createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: 'light',
  toggleTheme: () => {},
});

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [selectedSeller, setSelectedSeller] = useState<User | null>(null);
  const [ads, setAds] = useState<Ad[]>(ADS);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  const navigate = useCallback((page: Page, data?: Ad | User) => {
    setCurrentPage(page);
    if (page === Page.AdDetails && data && 'seller' in data) {
        setSelectedAd(data);
    }
    if (page === Page.Seller && data && 'avatarUrl' in data) {
        setSelectedSeller(data);
    }
    window.scrollTo(0, 0);
  }, []);

  const handlePostAd = useCallback((newAd: Ad) => {
    setAds(prevAds => [newAd, ...prevAds]);
    navigate(Page.Home);
  }, [navigate]);

  const toggleFavorite = useCallback((adId: string) => {
    setFavorites(prevFavorites => {
      const newFavorites = new Set(prevFavorites);
      if (newFavorites.has(adId)) {
        newFavorites.delete(adId);
      } else {
        newFavorites.add(adId);
      }
      return newFavorites;
    });
  }, []);

  const favoriteAds = useMemo(() => ads.filter(ad => favorites.has(ad.id)), [ads, favorites]);
  const sellerAds = useMemo(() => ads.filter(ad => ad.seller.id === selectedSeller?.id), [ads, selectedSeller]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.AdDetails:
        return selectedAd && <AdDetailsPage ad={selectedAd} onSellerClick={navigate} onToggleFavorite={toggleFavorite} isFavorite={favorites.has(selectedAd.id)} />;
      case Page.PostAd:
        return <PostAdPage onPostAd={handlePostAd} />;
      case Page.Favorites:
        return <FavoritesPage ads={favoriteAds} onAdClick={navigate} onToggleFavorite={toggleFavorite} favorites={favorites} />;
      case Page.Seller:
        return selectedSeller && <SellerPage seller={selectedSeller} ads={sellerAds} onAdClick={navigate} onToggleFavorite={toggleFavorite} favorites={favorites} />;
      case Page.Home:
      default:
        return <HomePage ads={ads} onAdClick={navigate} onToggleFavorite={toggleFavorite} favorites={favorites} />;
    }
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
        <Header onNavigate={navigate} />
        <main className="container mx-auto p-4 lg:p-6">
            {renderPage()}
        </main>
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
