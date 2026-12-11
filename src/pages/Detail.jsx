import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { getStudioById } from "../services/studioAPI";

import StudioGallery from "../components/studios/detail/StudioGallery";
import StudioMap from "../components/studios/detail/StudioMap";
import StudioBooking from "../components/studios/detail/StudioBooking";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [studio, setStudio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const fetchStudio = async () => {
      try {
        const data = await getStudioById(id);
        setStudio(data);
        setError(false);
      } catch (err) {
        console.error("❌ Gagal ambil studio:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchStudio();
  }, [id]);

  useEffect(() => {
    if (location.state?.fromEdit) {
      const timeout = setTimeout(() => {
        window.history.replaceState(null, "", window.location.pathname);
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [location.state]);

  // Format jam operasional
  const formatJamOperasional = (jam) => {
    if (!jam || typeof jam !== "object") return "-";

    const buka = jam.buka?.trim();
    const tutup = jam.tutup?.trim();

    if (buka && tutup) return `${buka} - ${tutup}`;

    return buka || tutup || "-";
  };

  // Validasi koordinat lokasi studio
  const isValidLatLng = (lokasi) => {
    return (
      lokasi &&
      typeof lokasi.lat === "number" &&
      typeof lokasi.lng === "number" &&
      !isNaN(lokasi.lat) &&
      !isNaN(lokasi.lng)
    );
  };

  if (loading) {
    return (
      <div className="text-center p-8">
        <p className="text-gray-600">Memuat detail studio…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <h2 className="text-xl font-semibold text-red-600">Oops! Gagal memuat detail studio</h2>
        <p className="text-gray-500 mt-2">Cek koneksi internet atau pastikan server sedang berjalan.</p>
      </div>
    );
  }

  if (!studio) {
    return (
      <div className="text-center p-8">
        <h2 className="text-xl font-semibold text-red-600">Studio tidak ditemukan</h2>
        <p className="text-gray-500 mt-2">Pastikan ID studio valid atau hubungi admin jika ini seharusnya ada.</p>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold mb-1 text-gray-800">{studio.nama}</h2>

      <p className="text-sm text-gray-500 mb-2">{studio.kecamatan}</p>

      <p className="text-lg font-semibold text-gray-700 mb-4">
        Rp {parseInt(studio.harga_per_jam || 0).toLocaleString("id-ID")}/Jam
      </p>

      {/* Galeri Studio */}
      <StudioGallery images={studio.gambar} />

      {/* Informasi Studio */}
      <p className="mb-4 text-gray-700 whitespace-pre-line">{studio.deskripsi || "Belum ada deskripsi."}</p>

      <p className="mb-2">
        <strong>Alamat:</strong> {studio.alamat || "-"}
      </p>

      <p className="mb-2">
        <strong>Telepon:</strong> {studio.no_telp || "-"}
      </p>

      <p className="mb-6">
        <strong>Jam Operasional:</strong> {formatJamOperasional(studio.jam_operasional)}
      </p>

      {/* Peta Studio */}
      <StudioMap location={studio.lokasi} studioName={studio.nama} />

      {/* Tombol Aksi */}
      <div className="flex flex-col md:flex-row gap-4">
        <button
          type="button"
          onClick={() =>
            isValidLatLng(studio.lokasi)
              ? window.open(`https://www.google.com/maps?q=${studio.lokasi.lat},${studio.lokasi.lng}`, "_blank")
              : alert("Lokasi tidak tersedia")
          }
          className="bg-stone-200 hover:bg-gray-300 px-6 py-3 rounded-xl font-semibold w-full md:w-auto cursor-pointer"
        >
          Lihat Peta
        </button>

        {isAdmin && (
          <button
            type="button"
            onClick={() => navigate(`/edit/${studio._id || studio.id}`)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold w-full md:w-auto cursor-pointer"
          >
            Edit Studio
          </button>
        )}

        <button
          type="button"
          onClick={() => setFormVisible((prev) => !prev)}
          className="bg-merah hover:bg-merah-200 text-white px-6 py-3 rounded-xl font-semibold w-full md:w-auto cursor-pointer"
        >
          {formVisible ? "Tutup Form" : "Pesan Sekarang"}
        </button>
      </div>

      {/* Form Pemesanan */}
      <StudioBooking studio={studio} formVisible={formVisible} />
    </div>
  );
}
