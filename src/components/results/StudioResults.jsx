import StudioCard from "../studios/StudioCard";
import Loading from "../common/Loading";

const LIMIT = 6;

function StudioResults({ studios, loading, showAll, onShowAll }) {
  if (loading) {
    return <Loading />;
  }

  if (!studios.length) {
    return <p className="text-gray-500 text-center mt-10">Tidak ada studio yang cocok dengan pencarian kamu.</p>;
  }

  return (
    <>
      {/* STUDIO GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {(showAll ? studios : studios.slice(0, LIMIT)).map((studio) => {
          const imagePath = studio.thumbnail || studio.gambar?.[0] || null;

          return (
            <StudioCard
              key={studio.id}
              studioId={studio.id}
              studioName={studio.nama}
              priceLabel={`Rp ${studio.harga_per_jam?.toLocaleString() || "N/A"} / Jam`}
              imagePath={imagePath}
            />
          );
        })}
      </div>

      {/* SHOW ALL BUTTON */}
      {!showAll && studios.length > LIMIT && (
        <div className="flex justify-center mt-6">
          <button
            type="button"
            onClick={onShowAll}
            className="px-6 py-2 bg-merah hover:bg-merah-200 text-white rounded-full shadow transition text-sm cursor-pointer"
          >
            Lihat Semua Studio
          </button>
        </div>
      )}
    </>
  );
}

export default StudioResults;
