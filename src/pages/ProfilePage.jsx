// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";

/**
 * ProfilePage with avatar loading from src/assets/avatars
 * Adjusted to avoid being hidden under a fixed header/navbar.
 *
 * - Uses padding-top that respects a CSS variable: --header-height (fallback 6rem)
 * - Also includes responsive Tailwind paddings (pt-20 on small, pt-24 on md+)
 *
 * Place avatar files into: src/assets/avatars/
 * Example: 202310001.jpg or john-doe.png
 */

export default function ProfilePage() {
  const kelompok = {
    judul: "Kelompok Praktikum 5",
    mataKuliah: "Praktikum Pemrograman Angkatangkat Bergerak",
    semester: "2025 / Genap",
    Modul: "Modul 5",
    anggota: [
      { nama: "Farhan Nasrullah", nim: "21120123120039", Angkatan: "2023" },
      { nama: "Caesar Deva Irfan Putra", nim: "202310002", Angkatan: "2023" },
      { nama: "Rahmadian Setyo Purnomo", nim: "202310003", Angkatan: "2023" },
      { nama: "Syahbana Hatab", nim: "202310004", Angkatan: "2023" },
    ],
  };

  const [avatarsMap, setAvatarsMap] = useState({});

  useEffect(() => {
    try {
      const modules = import.meta.globEager("../assets/avatars/*.{png,jpg,jpeg,svg}", { as: "url" });
      const map = {};
      Object.keys(modules).forEach((path) => {
        const parts = path.split("/");
        const filename = parts[parts.length - 1];
        const nameOnly = filename.replace(/\.[^/.]+$/, "");
        map[nameOnly.toLowerCase()] = modules[path];
      });
      setAvatarsMap(map);
    } catch (err) {
      setAvatarsMap({});
    }
  }, []);

  const normalize = (s) =>
    s
      .toString()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const findAvatarFor = (member) => {
    const nimKey = member.nim?.toString().toLowerCase();
    if (nimKey && avatarsMap[nimKey]) return avatarsMap[nimKey];

    const nameKey = normalize(member.nama || "");
    if (nameKey) {
      if (avatarsMap[nameKey]) return avatarsMap[nameKey];
      const found = Object.keys(avatarsMap).find((k) => k.includes(nameKey));
      if (found) return avatarsMap[found];
    }

    const first = Object.values(avatarsMap)[0];
    if (first) return first;
    return null;
  };

  const getInitials = (fullName) =>
    fullName
      .split(" ")
      .map((p) => p[0] || "")
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const [fadeIn, setFadeIn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFadeIn(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      /* padding-top prevents navbar overlap.
         - CSS variable --header-height can be set globally (eg. :root{--header-height:64px})
         - Tailwind classes ensure reasonable defaults on different screens.
      */
      className={`min-h-screen pt-20 sm:pt-24 p-4 sm:p-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50`}
      style={{ paddingTop: "var(--header-height, 6rem)" }}
      aria-live="polite"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header
          className={`mb-6 transform transition-all duration-700 ${
            fadeIn ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
          }`}
        >
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
            Profile Kelompok Praktikum
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Informasi lengkap tentang anggota kelompok — disertai foto avatar bila tersedia.
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Summary Card */}
          <aside
            className={`md:col-span-1 bg-white/95 backdrop-blur-sm rounded-2xl shadow p-6 border border-slate-100 transform transition-all duration-700 ${
              fadeIn ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="relative flex-none">
                <div className="h-16 w-16 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center text-lg">
                  {getInitials(kelompok.judul)}
                </div>
                <span className="absolute -inset-0.5 rounded-full animate-pulse border border-indigo-200" />
              </div>

              <div className="flex-1">
                <h2 className="text-lg font-semibold text-slate-900">
                  {kelompok.judul}
                </h2>
                <div className="text-sm text-slate-500">{kelompok.mataKuliah}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs bg-indigo-50 text-indigo-700 rounded-full font-medium">
                    {kelompok.semester}
                  </span>
                  <span className="px-2 py-1 text-xs bg-slate-50 text-slate-700 rounded-full">
                    Modul: {kelompok.Modul}
                  </span>
                  <span className="px-2 py-1 text-xs bg-green-50 text-green-700 rounded-full">
                    {kelompok.anggota.length} Anggota
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 text-sm text-slate-600">
              <p>
                Taruh foto/avatar anggota di <code>src/assets/avatars/</code>. Format:
                .jpg/.png/.svg. Prioritas pencocokan: <strong>NIM</strong> → <strong>Nama</strong>.
              </p>
            </div>
          </aside>

          {/* Members list */}
          <section
            className={`md:col-span-2 bg-white/95 backdrop-blur-sm rounded-2xl shadow p-6 border border-slate-100 transform transition-all duration-700 ${
              fadeIn ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">Daftar Anggota</h3>
              <div className="text-sm text-slate-500">Urut berdasarkan Angkatan</div>
            </div>

            <div className="space-y-3">
              {kelompok.anggota.map((m, idx) => {
                const delay = `${idx * 80}ms`;
                const avatar = findAvatarFor(m);
                return (
                  <article
                    key={m.nim}
                    className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-100 bg-white transform transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      transitionDelay: delay,
                      opacity: fadeIn ? 1 : 0,
                      transform: fadeIn ? undefined : "translateY(12px)",
                    }}
                    tabIndex={0}
                    aria-label={`${m.nama} N I M ${m.nim}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative flex-none">
                        {avatar ? (
                          <img
                            src={avatar}
                            alt={`${m.nama} avatar`}
                            className="h-12 w-12 rounded-full object-cover border border-slate-100 shadow-sm"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-700 font-semibold flex items-center justify-center text-md">
                            {getInitials(m.nama)}
                          </div>
                        )}
                        <span className="absolute -inset-0.5 rounded-full animate-ping-slow" />
                      </div>

                      <div>
                        <div className="text-sm font-medium text-slate-900">{m.nama}</div>
                        <div className="text-xs text-slate-500">NIM: {m.nim}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-sm text-slate-600">{m.Angkatan}</div>
                      <button
                        type="button"
                        className="text-xs px-2 py-1 rounded-md border border-slate-100 bg-slate-50 text-slate-700 hover:bg-slate-100 transition"
                        onClick={() => alert(`${m.nama}\nNIM: ${m.nim}\nAngkatan: ${m.Angkatan}`)}
                        aria-label={`Lihat detail ${m.nama}`}
                      >
                        Detail
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 hidden md:block">
              <div className="text-xs text-slate-500 mb-2">Ringkasan tabel</div>
              <div className="overflow-x-auto rounded-md border border-slate-100">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-2 text-slate-600">No</th>
                      <th className="px-4 py-2 text-slate-600">Nama</th>
                      <th className="px-4 py-2 text-slate-600">NIM</th>
                      <th className="px-4 py-2 text-slate-600">Angkatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kelompok.anggota.map((m, i) => (
                      <tr key={`row-${m.nim}`} className="odd:bg-white even:bg-slate-50">
                        <td className="px-4 py-3">{i + 1}</td>
                        <td className="px-4 py-3">{m.nama}</td>
                        <td className="px-4 py-3">{m.nim}</td>
                        <td className="px-4 py-3">{m.Angkatan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>

      <style>{`
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.6; }
          70% { transform: scale(1.9); opacity: 0; }
          100% { transform: scale(2); opacity: 0; }
        }
        .animate-ping-slow {
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 1px solid rgba(99,102,241,0.12);
          animation: ping-slow 1.8s cubic-bezier(.4,0,.2,1) infinite;
        }
      `}</style>
    </div>
  );
}
