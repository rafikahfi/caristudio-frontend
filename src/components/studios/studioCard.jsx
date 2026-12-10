import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { getStudioImageUrl } from "../../utils/getStudioImageUrl";

const DEFAULT_IMAGE = "/default.jpg";

function StudioCard({ studioId, studioName, priceLabel, imagePath }) {
  const imageUrl = getStudioImageUrl(imagePath);

  return (
    <Link
      to={`/detail/${studioId}`}
      className="group block cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition hover:bg-merah hover:shadow-lg"
    >
      <div className="h-40 w-full overflow-hidden bg-black">
        <LazyLoadImage
          src={imageUrl}
          alt={studioName || "Studio"}
          effect="blur"
          placeholderSrc={DEFAULT_IMAGE}
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover object-center"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = DEFAULT_IMAGE;
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="mb-1 truncate text-base font-semibold transition group-hover:text-white">
          {studioName || "Tanpa Nama"}
        </h3>

        <p className="line-clamp-2 text-sm text-gray-600 transition group-hover:text-white">{priceLabel || "-"}</p>
      </div>
    </Link>
  );
}

export default StudioCard;
