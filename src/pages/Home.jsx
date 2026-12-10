import { useState, useEffect } from "react";
import { getAllStudios } from "../services/studioAPI";
import LocationMarquee from "../components/home/LocationMarquee";
import SearchBar from "../components/home/SearchBar";
import HeroSlideshow from "../components/home/HeroSlideshow";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function Home() {
  const [serverError, setServerError] = useState(false);
  const [loadingServerCheck, setLoadingServerCheck] = useState(true);
  const [studios, setStudios] = useState([]);

  useEffect(() => {
    const cekBackend = async () => {
      try {
        const res = await fetch(`${BASE_URL}/ping`);

        if (!res.ok) throw new Error("Server tidak OK");

        setServerError(false);
      } catch (err) {
        console.error("Gagal konek ke backend:", err);
        setServerError(true);
      } finally {
        setLoadingServerCheck(false);
      }
    };

    cekBackend();
  }, []);

  useEffect(() => {
    const fetchStudios = async () => {
      try {
        const data = await getAllStudios();
        setStudios(data.sort(() => Math.random() - 0.5));
      } catch (error) {
        console.error("Gagal mengambil data studio:", error);
      }
    };

    fetchStudios();
  }, []);

  if (loadingServerCheck) {
    return <p className="text-center mt-10 text-gray-600">Mengecek koneksi ke server...</p>;
  }

  if (serverError) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-xl font-semibold text-red-600">Oops! Server tidak dapat dihubungi</h2>
        <p className="text-gray-500 mt-2">Pastikan server sudah berjalan.</p>
      </div>
    );
  }

  return (
    <div className="sm:px-9 text-center pt-10">
      <h1 className="text-4xl sm:text-5xl font-bold mb-6">Mau Kemana?</h1>

      {/* Carousel Kecamatan + Kabupaten */}
      <LocationMarquee />

      {/* Search Bar */}
      <SearchBar />

      {/* Hero Section Slideshow */}
      <HeroSlideshow studios={studios} />
    </div>
  );
}

export default Home;
