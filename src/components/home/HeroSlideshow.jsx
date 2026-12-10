import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { getStudioImageUrl } from "../../utils/getStudioImageUrl";

function HeroSlideshow({ studios }) {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  const navigate = useNavigate();

  const currentStudio = studios[currentHeroIndex];

  useEffect(() => {
    if (studios.length === 0) return;

    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % studios.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [studios.length]);

  return (
    <div className="bg-merah rounded-3xl mx-4 mb-10 sm:mx-10 mt-15 p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-white shadow-md">
      {/* Gambar Hero */}
      <div className="w-full sm:w-1/2 rounded-2xl overflow-hidden aspect-[16/9] bg-black">
        <LazyLoadImage
          src={getStudioImageUrl(currentStudio?.thumbnail)}
          alt={currentStudio?.nama || "Studio"}
          effect="blur"
          placeholderSrc="/default.jpg"
          loading="eager"
          className="w-full h-full object-cover"
          wrapperClassName="w-full h-full"
        />
      </div>

      {/* Deskripsi dan Tombol */}
      <div className="flex flex-col text-left sm:w-1/2">
        <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">Telusuri Studio Favoritmu</h2>

        <p className="text-base sm:text-lg mb-4 text-white/90">
          Studio-studio ini dipilih secara acak dari berbagai wilayah di Bekasi. Klik untuk melihat detailnya.
        </p>

        <button
          onClick={() => navigate(`/detail/${currentStudio.id}`)}
          disabled={!currentStudio?.id}
          className="bg-white text-merah font-semibold px-5 py-2 rounded-full hover:bg-gray-100 transition cursor-pointer self-end sm:self-start disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Lihat Studio Ini
        </button>
      </div>
    </div>
  );
}

export default HeroSlideshow;
