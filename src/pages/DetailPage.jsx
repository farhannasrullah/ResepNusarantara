import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

export default function DetailPage({ recipe, onBack }) {
  const [fadeIn, setFadeIn] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // animasi fade-in saat muncul
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleBack = () => {
    // animasi keluar sebelum balik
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

  return (
    <div
      className={`min-h-screen relative flex flex-col items-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-10 px-4 md:px-8 transition-all duration-700 ease-out ${
        !fadeIn ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'
      } ${fadeOut ? 'opacity-0 scale-105 -translate-y-4' : ''}`}
    >

      {/* 🌟 Tombol Back UX Premium */}
      <button
        onClick={handleBack}
        className={`fixed top-5 left-5 z-50 flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/50 rounded-full px-4 py-2 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 ease-out ${
          fadeOut ? 'opacity-0 -translate-x-4' : fadeIn ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}
      >
        <ArrowLeft className="w-5 h-5 text-blue-600" />
        <span className="font-medium text-blue-700 hidden sm:inline">Kembali</span>
      </button>

      {/* ✨ Kontainer utama */}
      <div
        className={`max-w-4xl w-full bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden transition-all duration-700 ease-out transform ${
          fadeOut ? 'opacity-0 scale-105' : fadeIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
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
