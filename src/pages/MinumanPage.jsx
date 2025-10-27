// src/pages/MinumanPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { ResepMinuman } from '../data/minuman';
import RecipeGrid from '../components/minuman/RecipeGrid';
import SearchBar from '../components/navbar/SearchBar';
import Pagination from '../components/navbar/Pagination';

export default function MinumanPage({
  onOpenDetail = () => {},
  onToggleFavorite = () => {},
  favoritesMap = new Map(),
}) { // ✅ cuma tambahkan ini
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);

  const allMinuman = useMemo(() => Object.values(ResepMinuman.resep || {}), []);

  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setFilteredRecipes(allMinuman);
      return;
    }

    const filtered = allMinuman.filter((recipe) => {
      const name = (recipe.name || recipe.title || '').toString().toLowerCase();
      return name.includes(q);
    });

    setFilteredRecipes(filtered);
  }, [searchQuery, allMinuman]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredRecipes]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / itemsPerPage));

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const displayedRecipes = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredRecipes.slice(start, start + itemsPerPage);
  }, [filteredRecipes, currentPage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-cyan-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-2xl font-semibold mb-4">Minuman</h1>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Cari nama resep minuman..."
        />

        {displayedRecipes.length === 0 ? (
          <p className="text-center text-gray-600 mt-8">
            Tidak ada resep untuk kata kunci <span className="font-medium">"{searchQuery}"</span>
          </p>
        ) : (
          <RecipeGrid recipes={displayedRecipes} onOpenDetail={onOpenDetail} onToggleFavorite={onToggleFavorite} favoritesMap={favoritesMap} category="minuman" />

        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
          onNext={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        />
      </main>
    </div>
  );
}
