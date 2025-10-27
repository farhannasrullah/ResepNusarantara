// src/pages/DetailPage.jsx
import { useState, useEffect } from 'react';
import { ArrowLeft, Heart as HeartIcon } from 'lucide-react';

export default function DetailPage({
  recipe,
  category = 'makanan', // pastikan parent kirim kategori ('makanan' atau 'minuman'), default 'makanan'
  onBack,
  onToggleFavorite,     // function(recipe, category)
  favoritesMap,         // Map or array or object containing favorites
}) {
  const [fadeIn, setFadeIn] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [pulse, setPulse] = useState(false); // for quick pulse animation when toggled

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleBack = () => {
    setFadeOut(true);
    setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        if (typeof onBack === 'function') onBack();
      }, 100);
    }, 600);
  };

  if (!isVisible) return null;

  if (!recipe) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-600">
        <p>Resep tidak ditemukan 😢</p>
        <button
          onClick={handleBack}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Kembali
        </button>
      </div>
    );
  }

  // helper untuk key
  const makeKey = (cat, r) => `${cat}-${r.id}`;

  // cek favorit (mendukung Map, array, atau object)
  const isFavorited = (r) => {
    const key = makeKey(category, r);
    if (!favoritesMap) return false;
    if (typeof favoritesMap.has === 'function') return favoritesMap.has(key);
    if (Array.isArray(favoritesMap)) return favoritesMap.some(f => f.key === key || (f.recipe && f.recipe.id === r.id && f.category === category));
    if (typeof favoritesMap === 'object') return !!favoritesMap[key];
    return false;
  };

  const fav = isFavorited(recipe);

  const handleToggleFavorite = (e) => {
    // jika tombol di dalam area clickable lain, stop propagation (safety)
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();

    if (typeof onToggleFavorite === 'function') {
      onToggleFavorite(recipe, category);
    } else {
      // no-op fallback, but still show pulse so user sees feedback
    }

    // pulse animation feedback
    setPulse(true);
    setTimeout(() => setPulse(false), 380);
  };

  return (
    <div
      className={`min-h-screen relative flex flex-col items-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10 px-4 md:px-8 transition-all duration-700 ease-out ${
        !fadeIn ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'
      } ${fadeOut ? 'opacity-0 scale-105 -translate-y-4' : ''}`}
    >
      {/* Back button */}
      <button
        onClick={handleBack}
        className={`fixed top-5 left-5 z-50 flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/50 rounded-full px-4 py-2 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 ease-out ${
          fadeOut ? 'opacity-0 -translate-x-4' : fadeIn ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}
        aria-label="Kembali"
      >
        <ArrowLeft className="w-5 h-5 text-blue-600" />
        <span className="font-medium text-blue-700 hidden sm:inline">Kembali</span>
      </button>

      {/* Detail card */}
      <div
        className={`max-w-4xl w-full relative bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden transition-all duration-700 ease-out transform ${
          fadeOut ? 'opacity-0 scale-105' : fadeIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {/* Heart button placed top-right of the card */}
        <div className="absolute z-40 right-5 top-5">
          <button
            onClick={handleToggleFavorite}
            aria-label={fav ? 'Hapus favorit' : 'Tambah favorit'}
            title={fav ? 'Hapus favorit' : 'Tambah favorit'}
            className={`flex items-center justify-center w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-white/50 shadow-sm transition-transform duration-200 focus:outline-none ${
              pulse ? 'scale-110' : ''
            }`}
          >
            <HeartIcon className={`w-5 h-5 ${fav ? 'text-red-500' : 'text-gray-400'}`} />
          </button>
        </div>

        <div className="relative w-full overflow-hidden">
          <img
            src={recipe.image_url}
            alt={recipe.name}
            className={`w-full h-64 md:h-96 object-cover transition-transform duration-1000 ease-out ${
              fadeIn && !fadeOut ? 'scale-100' : 'scale-110'
            }`}
          />
        </div>

        <div className="p-6 md:p-10">
          <h1
            className={`text-3xl md:text-5xl font-bold text-slate-800 mb-6 transition-all duration-700 ease-out ${
              fadeOut ? 'opacity-0 translate-y-2' : fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {recipe.name}
          </h1>

          {/* Bahan-bahan */}
          <section
            className={`mb-8 transition-all duration-700 delay-150 ease-out ${
              fadeOut ? 'opacity-0 translate-y-3' : fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <h2 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3">
              Bahan-bahan
            </h2>
            <ul className="list-disc list-inside text-slate-700 space-y-1">
              {recipe.ingredients.map((item, idx) => (
                <li
                  key={idx}
                  className={`transition-all duration-500 delay-[${idx * 50}ms] ${
                    fadeIn ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Langkah-langkah */}
          <section
            className={`transition-all duration-700 delay-300 ease-out ${
              fadeOut ? 'opacity-0 translate-y-3' : fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <h2 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3">
              Langkah-langkah
            </h2>
            <ol className="list-decimal list-inside text-slate-700 space-y-2">
              {recipe.steps.map((step, idx) => (
                <li
                  key={idx}
                  className={`transition-all duration-500 delay-[${idx * 60}ms] ${
                    fadeIn ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'
                  }`}
                >
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
