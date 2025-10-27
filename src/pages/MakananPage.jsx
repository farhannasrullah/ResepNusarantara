// src/pages/MakananPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { ResepMakanan } from '../data/makanan';
import RecipeGrid from '../components/makanan/RecipeGrid';
import SearchBar from '../components/navbar/SearchBar';
import Pagination from '../components/navbar/Pagination';

export default function MakananPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  // pagination
  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);

  // stable list of all makanan
  const allMakanan = useMemo(() => Object.values(ResepMakanan.resep || {}), []);

  // filtering logic (case-insensitive)
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setFilteredRecipes(allMakanan);
      return;
    }

    const filtered = allMakanan.filter((recipe) => {
      const name = (recipe.name || recipe.title || '').toString().toLowerCase();
      // jika mau include other fields: description/ingredients -> gabungkan di sini
      return name.includes(q);
    });

    setFilteredRecipes(filtered);
  }, [searchQuery, allMakanan]);

  // reset page ketika hasil filter berubah (mis. user cari atau clear search)
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredRecipes]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / itemsPerPage));

  // clamp currentPage agar tetap valid jika totalPages mengecil
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  // slice recipes sesuai halaman
  const displayedRecipes = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredRecipes.slice(start, start + itemsPerPage);
  }, [filteredRecipes, currentPage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-2xl font-semibold mb-4">Makanan</h1>

        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Cari nama resep makanan..." />

        {displayedRecipes.length === 0 ? (
          <p className="text-center text-gray-600 mt-8">
            Tidak ada resep untuk kata kunci <span className="font-medium">"{searchQuery}"</span>
          </p>
        ) : (
          <RecipeGrid recipes={displayedRecipes} />
        )}

        {/* Pagination */}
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
