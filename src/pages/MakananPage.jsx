// src/pages/MakananPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { ResepMakanan } from '../data/makanan';
import RecipeGrid from '../components/makanan/RecipeGrid';
import SearchBar from '../components/navbar/SearchBar';

export default function MakananPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  // buat array stabil dari data resep (agar tidak berubah setiap render)
  const allMakanan = useMemo(() => Object.values(ResepMakanan.resep || {}), []);

  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setFilteredRecipes(allMakanan);
      return;
    }

    const filtered = allMakanan.filter((recipe) => {
      const name = (recipe.name || recipe.title || '').toString().toLowerCase();
      // jika mau include bahan/desc: const extra = (recipe.ingredients || []).join(' ').toLowerCase();
      return name.includes(q);
    });

    setFilteredRecipes(filtered);
  }, [searchQuery, allMakanan]);

  // inisialisasi saat pertama kali mount (agar langsung tampil semua)
  useEffect(() => {
    setFilteredRecipes(allMakanan);
  }, [allMakanan]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-2xl font-semibold mb-4">Makanan</h1>

        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Cari nama resep makanan..." />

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
