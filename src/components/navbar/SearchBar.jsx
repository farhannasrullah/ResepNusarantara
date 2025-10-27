// src/components/navbar/SearchBar.jsx
import React from "react";

export default function SearchBar({ value, onChange, placeholder = "Cari resep..." }) {
  return (
    <div className="w-full mb-6">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search recipes"
        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
    </div>
  );
}
