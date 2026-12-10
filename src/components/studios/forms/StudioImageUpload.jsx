function StudioImageUpload({
  thumbnailPreview,
  onThumbnailChange,
  imagePreviews,
  onImagesChange,
  onRemoveImage,
  fileInputRef,
  isEdit = false,
}) {
  return (
    <>
      {/* Thumbnail Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail Studio</label>

        <label className="inline-block bg-gray-100 hover:bg-gray-200 border border-gray-300 text-sm px-4 py-2 rounded-md cursor-pointer">
          {isEdit ? "Pilih Thumbnail Baru" : "Pilih Thumbnail"}

          <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={onThumbnailChange} className="hidden" />
        </label>

        {thumbnailPreview && (
          <img src={thumbnailPreview} alt="Thumbnail Preview" className="h-28 mt-3 object-cover rounded-md" />
        )}
      </div>

      {/* Gallery Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Gambar Studio</label>

        <label className="inline-block bg-gray-100 hover:bg-gray-200 border border-gray-300 text-sm px-4 py-2 rounded-md cursor-pointer">
          {isEdit ? "Pilih Gambar Baru" : "Pilih Gambar"}

          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            multiple
            onChange={onImagesChange}
            className="hidden"
          />
        </label>

        <p className="text-sm text-gray-500 mt-1">
          {imagePreviews.length > 0 ? `${imagePreviews.length} gambar dipilih` : "Belum ada gambar dipilih"}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
          {imagePreviews.map((image, index) => (
            <div key={image.id ?? index} className="relative group rounded-lg overflow-hidden shadow-sm">
              <img src={image.url} alt={`preview-${index}`} className="h-28 w-full object-cover" />

              <button
                type="button"
                onClick={() => onRemoveImage(index)}
                className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default StudioImageUpload;
