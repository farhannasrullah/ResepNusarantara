// src/components/navbar/Pagination.jsx
import React from "react";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPrev = () => {},
  onNext = () => {},
}) {
  if (totalPages <= 1) return null;

  const baseBtn =
    "px-4 py-2 rounded-md border transition duration-200 ease-out transform disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-300";

  const enabledPrev = currentPage > 1;
  const enabledNext = currentPage < totalPages;

  return (
    <div className="flex items-center justify-center space-x-4 mt-8">
      <button
        onClick={() => onPrev()}
        disabled={!enabledPrev}
        aria-label="Sebelumnya"
        className={`${baseBtn} ${
          enabledPrev
            ? "bg-white/90 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-lg hover:-translate-y-1 active:scale-95"
            : "bg-white/40"
        }`}
      >
        Sebelumnya
      </button>

      <div className="text-sm text-slate-700">
        Halaman <span className="font-semibold">{currentPage}</span> dari{" "}
        <span className="font-medium">{totalPages}</span>
      </div>

      <button
        onClick={() => onNext()}
        disabled={!enabledNext}
        aria-label="Berikutnya"
        className={`${baseBtn} ${
          enabledNext
            ? "bg-white/90 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-lg hover:-translate-y-1 active:scale-95"
            : "bg-white/40"
        }`}
      >
        Berikutnya
      </button>
    </div>
  );
}
