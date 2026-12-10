import { useMemo, useState } from "react";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Animasi Loading pada Galeri Studio
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

function StudioGallery({ images = [] }) {
  const [sliderInstance, setSliderInstance] = useState(null);
  const [imageRatios, setImageRatios] = useState({});

  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const imageUrls = useMemo(() => {
    return images.map((img) => {
      if (!img || typeof img !== "string") return "/default.jpg";
      if (img.startsWith("http")) return img;

      const cleanPath = img.replace(/^\/+/, "");
      const baseUrl = BASE_URL?.replace(/\/+$/, "");

      if (!baseUrl) return "/default.jpg";

      return `${baseUrl}/${cleanPath}?v=${Date.now()}`;
    });
  }, [images, BASE_URL]);

  const [sliderRef] = useKeenSlider(
    {
      loop: true,
      mode: "snap",
      slides: { perView: 1, spacing: 16 },
      breakpoints: {
        "(min-width: 640px)": {
          slides: { perView: 2, spacing: 16 },
        },
        "(min-width: 1024px)": {
          slides: { perView: 3, spacing: 20 },
        },
      },
    },
    [(slider) => setSliderInstance(slider)],
  );

  const handleImageLoad = (e, idx) => {
    const img = e.target;
    const ratio = img.naturalWidth / img.naturalHeight;

    setImageRatios((prev) => ({
      ...prev,
      [idx]: ratio,
    }));
  };

  return (
    <div className="relative mb-8">
      <PhotoProvider>
        {images.length > 0 ? (
          <div ref={sliderRef} className="keen-slider px-1 sm:px-0">
            {imageUrls.map((url, idx) => {
              const isPortrait = imageRatios[idx] && imageRatios[idx] < 1;

              return (
                <PhotoView key={idx} src={url}>
                  <div className="keen-slider__slide">
                    <div className="rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center bg-black">
                      <LazyLoadImage
                        src={url}
                        alt={`Studio ${idx + 1}`}
                        effect="blur"
                        onLoad={(e) => handleImageLoad(e, idx)}
                        placeholderSrc="/default.jpg"
                        className={`w-full h-full ${isPortrait ? "object-contain" : "object-cover"}`}
                        wrapperClassName="w-full h-full"
                      />
                    </div>
                  </div>
                </PhotoView>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-gray-500 italic mb-8">Tidak ada gambar tersedia.</p>
        )}
      </PhotoProvider>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => sliderInstance?.prev()}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow p-2 z-10"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => sliderInstance?.next()}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow p-2 z-10"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
}

export default StudioGallery;
