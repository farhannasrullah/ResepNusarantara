// src/pages/FavoritePage.jsx
import { useState, useEffect } from 'react';
import { Eye, Heart } from 'lucide-react';

export default function FavoritePage({
  favorites = [],                   // array of { key, category, recipe }
  onOpenDetail,                     // function(recipe, category)
  onToggleFavorite,                 // function(recipe, category)
}) {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFadeIn(true), 80);
    return () => clearTimeout(t);
  }, []);

  const recipesForGrid = favorites.map((f) => ({
    recipe: f.recipe,
    category: f.category,
    key: f.key,
  }));

  return (
    <div
      className={`min-h-screen py-10 px-4 md:px-8 bg-gradient-to-br from-pink-50 via-white to-rose-50 transition-all duration-700 ease-out ${
        !fadeIn ? 'opacity-0 scale-98 translate-y-3' : 'opacity-100 scale-100 translate-y-0'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Favoritku</h1>
          <p className="text-sm text-slate-500 mt-1">
            Resep yang kamu tandai akan tersimpan di sini.
          </p>
        </div>

        {recipesForGrid.length === 0 ? (
          <div
            className={`rounded-2xl bg-white/80 backdrop-blur-sm p-12 text-center text-slate-600 shadow-sm transition-all duration-600 ${
              fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <p className="text-lg font-medium mb-2">Belum ada resep favorit</p>
            <p className="text-sm">Tandai resep dengan ikon hati untuk menyimpannya di sini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipesForGrid.map(({ recipe, category, key }, idx) => {
              const appearDelay = `${idx * 80}ms`;
              return (
                <article
                  key={key}
                  style={{ transitionDelay: appearDelay }}
                  className={`relative rounded-2xl overflow-hidden bg-white shadow-md transition-all duration-600 ease-out transform ${
                    fadeIn ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-98'
                  }`}
                >
                  {/* Image */}
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={recipe.image_url}
                      alt={recipe.name}
                      className={`w-full h-full object-cover transition-transform duration-800 ease-out ${
                        fadeIn ? 'scale-100' : 'scale-105'
                      }`}
                      style={{ transitionDelay: appearDelay }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 md:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800 text-base md:text-lg line-clamp-2">
                          {recipe.name}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-3">
                          {(recipe.ingredients || []).slice(0, 3).join(', ')}
                        </p>
                      </div>

                      {/* Heart (unfavorite) */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite && onToggleFavorite(recipe, category);
                        }}
                        aria-label="Hapus favorit"
                        className="ml-3 shrink-0 rounded-full p-2 bg-white/90 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-md transition-transform active:scale-95"
                        style={{ transitionDelay: appearDelay }}
                      >
                        <Heart className="w-5 h-5 text-red-500" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        onClick={() => onOpenDetail && onOpenDetail(recipe, category)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-medium shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95"
                        style={{
                          background: 'linear-gradient(90deg,#3b82f6,#6366f1)', // blue -> indigo
                          boxShadow: '0 6px 18px rgba(99,102,241,0.18)',
                          transitionDelay: appearDelay,
                        }}
                      >
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">Lihat Detail</span>
                      </button>

                      <div className="text-xs text-slate-500">
                        <div>{(recipe.steps || []).length} langkah</div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
