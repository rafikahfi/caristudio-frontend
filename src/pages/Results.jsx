import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getStudiosByQuery } from "../services/studioAPI";

import ResultSearchBar from "../components/results/ResultSearchBar";
import StudioResults from "../components/results/StudioResults";

const sortOptions = [
  { name: "A - Z", value: "asc" },
  { name: "Z - A", value: "desc" },
];

export default function Results() {
  /* ==================== STATE ==================== */
  const [showAll, setShowAll] = useState(false);
  const [studios, setStudios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  /* ==================== ROUTER ==================== */
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/me`, {
          method: "GET",
          credentials: "include",
        });

        setIsAdmin(res.ok);
      } catch (error) {
        console.error("❌ Gagal memeriksa akses admin:", error);
        setIsAdmin(false);
      }
    };

    checkAdmin();
  }, []);

  /* ==================== URL PARAMETERS ==================== */
  const params = new URLSearchParams(location.search);

  const displayQuery = params.get("q")?.trim() || "";
  const urlQuery = displayQuery.toLowerCase();

  const displayKecamatan = params.get("kecamatan")?.trim() || "";
  const urlKecamatan = displayKecamatan.toLowerCase();

  const displayKabupaten = params.get("kabupaten")?.trim() || "";
  const urlKabupaten = displayKabupaten.toLowerCase();

  /* ==================== FETCH STUDIOS ==================== */
  useEffect(() => {
    let isCancelled = false;
    let timeoutId;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(false);
        setShowAll(false);

        const queryParams = {};

        if (urlQuery) queryParams.q = urlQuery;
        if (urlKecamatan) queryParams.kecamatan = urlKecamatan;
        if (urlKabupaten) queryParams.kabupaten = urlKabupaten;

        const data = await getStudiosByQuery(queryParams);

        if (isCancelled) return;

        // Delay 300 ms agar loading tampil lebih smooth.
        timeoutId = setTimeout(() => {
          if (isCancelled) return;

          setStudios(data);
          setLoading(false);
        }, 300);
      } catch (err) {
        if (isCancelled) return;

        console.error("Gagal mengambil data studio:", err);
        setError(true);
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [urlQuery, urlKecamatan, urlKabupaten]);

  /* ==================== SORT STUDIOS ==================== */
  const sortedStudios = useMemo(() => {
    return [...studios].sort((a, b) =>
      sortOrder === "asc" ? a.nama.localeCompare(b.nama) : b.nama.localeCompare(a.nama),
    );
  }, [studios, sortOrder]);

  /* ==================== DROPDOWN HANDLER ==================== */
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  /* ==================== FORMAT TITLE ==================== */
  const formatJudul = () => {
    const kec = displayKecamatan
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    const kab = displayKabupaten
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    if (displayQuery && displayKecamatan) {
      return `Hasil Pencarian untuk "${displayQuery}" di Kecamatan: "${kec}"`;
    }

    if (displayQuery && displayKabupaten) {
      return `Hasil Pencarian untuk "${displayQuery}" di Kabupaten: "${kab}"`;
    }

    if (displayKecamatan) {
      return `Hasil Pencarian Berdasarkan Kecamatan: "${kec}"`;
    }

    if (displayKabupaten) {
      return `Hasil Pencarian Berdasarkan Kabupaten: "${kab}"`;
    }

    if (displayQuery) {
      return `Hasil Pencarian: "${displayQuery}"`;
    }

    return 'Hasil Pencarian: "Semua Studio"';
  };

  /* ==================== ERROR STATE ==================== */
  if (error) {
    return (
      <div className="text-center mt-20 px-4">
        <h2 className="text-xl font-semibold text-red-600">Oops! Gagal memuat data studio</h2>
        <p className="text-gray-500 mt-2">Cek koneksi internet atau pastikan server sedang berjalan.</p>
      </div>
    );
  }

  /* ==================== RENDER ==================== */
  return (
    <div className="px-6">
      {/* SEARCH FORM */}
      <ResultSearchBar />

      {/* SORTING + TITLE */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 mb-5 px-4 sm:px-0">
        {/* Title */}
        <div className="sm:flex-1">
          <h2 className="text-xl text-merah-500 text-center sm:text-left">{formatJudul()}</h2>
        </div>

        {/* Sorting Dropdown */}
        <div className="relative flex items-center gap-2 justify-center sm:justify-end" ref={dropdownRef}>
          <label className="text-sm font-medium">Urutkan:</label>

          <div className="relative w-fit">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="inline-flex items-center justify-between rounded-full bg-merah-200 text-white px-4 py-1.5 text-sm focus:outline-none ring-1 ring-merah-300 shadow hover:bg-merah-400 cursor-pointer"
            >
              {sortOptions.find((option) => option.value === sortOrder)?.name}
              <span className="ml-2 text-xs">▼</span>
            </button>

            <div
              className={`absolute mt-1 min-w-full bg-white rounded-lg shadow-md border border-gray-200 z-50 transition-all duration-150 origin-top ${
                dropdownOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              {sortOptions.map((option, index) => (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => {
                    setSortOrder(option.value);
                    setDropdownOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-1.5 text-sm transition ${
                    sortOrder === option.value ? "text-merah" : "hover:bg-merah-200 text-gray-700 hover:text-white"
                  } ${index === 0 ? "rounded-t-lg" : ""} ${index === sortOptions.length - 1 ? "rounded-b-lg" : ""}`}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ADD STUDIO BUTTON - ADMIN ONLY */}
      {isAdmin && (
        <div className="flex justify-end mb-4 px-4 sm:px-0">
          <button
            type="button"
            onClick={() => navigate("/tambah")}
            className="bg-merah text-white px-3 py-1.5 rounded-full hover:bg-merah-200 transition text-xs sm:text-sm font-semibold shadow cursor-pointer"
          >
            + Tambah Studio
          </button>
        </div>
      )}

      {/* STUDIO RESULTS */}
      <StudioResults studios={sortedStudios} loading={loading} showAll={showAll} onShowAll={() => setShowAll(true)} />
    </div>
  );
}
