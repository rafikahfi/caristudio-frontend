function StudioLocationPreview({ latitude, longitude }) {
  const latFloat = parseFloat(latitude);
  const lngFloat = parseFloat(longitude);

  const isValidLatLng = !isNaN(latFloat) && !isNaN(lngFloat);

  if (!isValidLatLng) return null;

  return (
    <div className="aspect-video mt-3">
      <iframe
        title="Preview Lokasi"
        className="w-full h-full rounded-md border"
        src={`https://maps.google.com/maps?q=${latFloat},${lngFloat}&z=15&output=embed`}
        loading="lazy"
      ></iframe>
    </div>
  );
}

export default StudioLocationPreview;
