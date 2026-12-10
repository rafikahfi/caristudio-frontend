import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Konfigurasi ikon marker Leaflet
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function StudioMap({ location, studioName }) {
  const isValidLatLng = (lokasi) => {
    return (
      lokasi &&
      typeof lokasi.lat === "number" &&
      typeof lokasi.lng === "number" &&
      !isNaN(lokasi.lat) &&
      !isNaN(lokasi.lng)
    );
  };

  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-800 mb-2">Lokasi Studio:</h3>

      {isValidLatLng(location) ? (
        <MapContainer
          center={[location.lat, location.lng]}
          zoom={16}
          scrollWheelZoom={false}
          className="w-full h-[300px] rounded-xl z-0"
        >
          <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <Marker position={[location.lat, location.lng]}>
            <Popup>{studioName}</Popup>
          </Marker>
        </MapContainer>
      ) : (
        <p className="text-sm text-red-500 italic">📍 Lokasi belum tersedia.</p>
      )}
    </div>
  );
}

export default StudioMap;
