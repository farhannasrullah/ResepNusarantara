// src/pages/MinumanPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { ResepMinuman } from '../data/minuman';
import RecipeGrid from '../components/minuman/RecipeGrid';
import SearchBar from '../components/navbar/SearchBar';

export default function MinumanPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  // buat array stabil dari data resep supaya tidak berubah tiap render
  const allMinuman = useMemo(() => Object.values(ResepMinuman.resep || {}), []);

  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setFilteredRecipes(allMinuman);
      return;
    }

    const filtered = allMinuman.filter((recipe) => {
      const name = (recipe.name || recipe.title || '').toString().toLowerCase();
      // jika mau juga searching di bahan/desc: gabungkan fields tambahan di sini
      return name.includes(q);
    });

    setFilteredRecipes(filtered);
  }, [searchQuery, allMinuman]);

  // inisialisasi tampilan semua resep saat mount atau data berubah
  useEffect(() => {
    setFilteredRecipes(allMinuman);
  }, [allMinuman]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-cyan-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-2xl font-semibold mb-4">Minuman</h1>

        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Cari nama resep minuman..." />

        {filteredRecipes.length === 0 ? (
          <p className="text-center text-gray-600 mt-8">
            Tidak ada resep untuk kata kunci <span className="font-medium">"{searchQuery}"</span>
          </p>
        ) : (
          <RecipeGrid recipes={filteredRecipes} />
        )}
      </main>
    </div>
  );
}
