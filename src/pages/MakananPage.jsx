import { useState, useEffect, useMemo } from 'react';
import { ResepMakanan } from '../data/makanan';
import RecipeGrid from '../components/makanan/RecipeGrid';
import SearchBar from '../components/navbar/SearchBar';
import Pagination from '../components/navbar/Pagination';

export default function MakananPage({
  onOpenDetail = () => {},
  onToggleFavorite = () => {},
  favoritesMap = new Map(),
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  // Pagination setup
  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);

  // Ambil semua data makanan
  const allMakanan = useMemo(() => Object.values(ResepMakanan.resep || {}), []);

  // Filter berdasarkan pencarian
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setFilteredRecipes(allMakanan);
      return;
    }

    const filtered = allMakanan.filter((recipe) => {
      const name = (recipe.name || '').toLowerCase();
      return name.includes(q);
    });

    setFilteredRecipes(filtered);
  }, [searchQuery, allMakanan]);

  // Reset ke halaman pertama saat hasil filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredRecipes]);

  // Hitung total halaman
  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / itemsPerPage));

  // Pastikan currentPage valid
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  // Ambil resep sesuai halaman saat ini
  const displayedRecipes = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredRecipes.slice(start, start + itemsPerPage);
  }, [filteredRecipes, currentPage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-2xl font-semibold mb-4">Makanan</h1>

        {/* 🔍 Search Bar */}
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="Cari nama resep makanan..." 
        />

        {/* 🔎 Jika hasil pencarian kosong */}
        {displayedRecipes.length === 0 ? (
          <p className="text-center text-gray-600 mt-8">
            Tidak ada resep untuk kata kunci <span className="font-medium">"{searchQuery}"</span>
          </p>
        ) : (
          <RecipeGrid recipes={displayedRecipes} onOpenDetail={onOpenDetail} onToggleFavorite={onToggleFavorite} favoritesMap={favoritesMap} category="makanan" />

        )}

        {/* 🔢 Pagination */}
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
