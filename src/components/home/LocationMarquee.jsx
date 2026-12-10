import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { districts, regencies } from "../../data/locations";

function LocationMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);

  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  const navigate = useNavigate();

  const allLocations = [...districts, ...regencies];

  const repeatedLocations = [...allLocations, ...allLocations, ...allLocations];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!wrapperRef.current || !contentRef.current) return;

      const containerWidth = wrapperRef.current.offsetWidth;
      const scrollWidth = contentRef.current.scrollWidth;

      const distance = scrollWidth - containerWidth;
      const speed = 25;

      const newDuration = Math.max(10, distance / speed);
      setDuration(newDuration);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="overflow-hidden py-4 mx-auto"
      style={{ width: "100%", maxWidth: "900px" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        ref={contentRef}
        className="flex gap-3 whitespace-nowrap px-4 animate-marquee"
        style={{
          minWidth: "fit-content",
          animationDuration: `${duration}s`,
          animationPlayState: isPaused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {repeatedLocations.map((item, i) => (
          <button
            key={`${item}-${i}`}
            onClick={() => {
              const isRegency = regencies.includes(item);
              const paramKey = isRegency ? "kabupaten" : "kecamatan";

              navigate(`/hasil?${paramKey}=${encodeURIComponent(item.toLowerCase())}`);
            }}
            className="cursor-pointer text-base sm:text-lg text-gray-800 relative sm:px-3 transition-all hover:text-merah"
          >
            <span className="after:content-[''] after:block after:h-[2px] after:bg-merah after:scale-x-0 after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100">
              {item}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default LocationMarquee;
