import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { districts, regencies } from "../../data/locations";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("kecamatan");
  const [selectedOption, setSelectedOption] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const trimmedQuery = query.trim();
    const trimmedOption = selectedOption.trim();

    if (!trimmedQuery && !trimmedOption) {
      alert("Masukkan kata kunci atau pilih lokasi terlebih dahulu.");
      return;
    }

    const params = new URLSearchParams();

    if (trimmedQuery) {
      params.append("q", trimmedQuery);
    }

    if (trimmedOption) {
      const paramKey = searchType === "kabupaten" ? "kabupaten" : "kecamatan";
      params.append(paramKey, trimmedOption);
    }

    navigate(`/hasil?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearchSubmit} className="flex flex-col items-center gap-3 mt-6 px-4">
      {/* Search Bar Wrapper */}
      <div className="flex flex-wrap sm:flex-nowrap items-center sm:gap-3 bg-white border border-gray-300 shadow-md rounded-full px-5 py-3 w-full sm:max-w-3xl focus-within:ring-2 focus-within:ring-merah-400">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[0]">
          <div className="absolute sm:left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="text-black">
              <path
                fill="currentColor"
                d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"
              />
            </svg>
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari studio musik..."
            className="w-full pl-6 sm:pl-10 py-2 text-sm rounded-full placeholder:text-gray-500 focus:outline-none bg-transparent"
          />
        </div>

        {/* Location Filter (Desktop) */}
        <div className="hidden sm:flex gap-2">
          <select
            value={searchType}
            onChange={(e) => {
              setSearchType(e.target.value);
              setSelectedOption("");
            }}
            className="border border-gray-300 rounded-full py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-merah-400 bg-white cursor-pointer"
          >
            <option value="kecamatan">Kecamatan</option>
            <option value="kabupaten">Kabupaten</option>
          </select>

          <select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="border border-gray-300 rounded-full py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-merah-400 bg-white cursor-pointer"
          >
            <option value="">Pilih {searchType === "kabupaten" ? "Kabupaten" : "Kecamatan"}</option>

            {(searchType === "kabupaten" ? regencies : districts).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex-shrink-0 flex items-center justify-center gap-2 bg-merah hover:bg-merah-200 active:bg-merah-400 text-white font-medium px-2.5 sm:px-5 py-2 rounded-full transition text-sm whitespace-nowrap cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="text-white">
            <path
              fill="currentColor"
              d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"
            />
          </svg>

          <span className="hidden sm:inline">Cari</span>
        </button>
      </div>

      {/* Mobile Location Filter Button */}
      <button
        type="button"
        onClick={() => setShowFilter((prev) => !prev)}
        className="sm:hidden text-merah font-medium text-sm underline mt-3"
      >
        {showFilter ? "Sembunyikan Filter Lokasi" : "Filter Lokasi"}
      </button>

      {/* Mobile Location Filter */}
      {showFilter && (
        <div className="sm:hidden w-full max-w-3xl flex flex-col gap-2">
          <select
            value={searchType}
            onChange={(e) => {
              setSearchType(e.target.value);
              setSelectedOption("");
            }}
            className="w-full border border-gray-300 rounded-full py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-merah-400 bg-white"
          >
            <option value="kecamatan">Kecamatan</option>
            <option value="kabupaten">Kabupaten</option>
          </select>

          <select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="w-full border border-gray-300 rounded-full py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-merah-400 bg-white"
          >
            <option value="">Pilih {searchType === "kabupaten" ? "Kabupaten" : "Kecamatan"}</option>

            {(searchType === "kabupaten" ? regencies : districts).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      )}
    </form>
  );
}

export default SearchBar;
