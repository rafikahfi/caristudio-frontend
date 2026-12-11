import { useState, useRef, useEffect } from "react";
import imageCompression from "browser-image-compression";
import { useNavigate } from "react-router-dom";
import NotAuthorized from "./NotAuthorized";
import { districts, regencies } from "../data/locations";
import { FormInput, FormTextArea } from "../components/studios/forms/StudioFormFields";
import StudioLocationPreview from "../components/studios/forms/StudioLocationPreview";
import StudioImageUpload from "../components/studios/forms/StudioImageUpload";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const MAX_UPLOAD_SIZE = 3.5 * 1024 * 1024; // 3.5 MB

export default function AddStudio() {
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/admin/me`, {
          method: "GET",
          credentials: "include",
        });

        setIsAdmin(res.ok);
      } catch (error) {
        console.error("❌ Gagal memeriksa akses admin:", error);
        setIsAdmin(false);
      }
    };

    checkAdmin();
  }, []);

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Memeriksa akses admin...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return <NotAuthorized />;
  }

  return <AddStudioForm />;
}

function AddStudioForm() {
  const [formData, setFormData] = useState({
    nama: "",
    kecamatan: "",
    deskripsi: "",
    alamat: "",
    no_telp: "",
    harga_per_jam: "",
    jam_operasional_buka: "00:00",
    jam_operasional_tutup: "23:59",
    latitude: "",
    longitude: "",
  });
  const studioLocations = [...districts, ...regencies];

  const [gambarPreview, setGambarPreview] = useState([]);
  const [originalImages, setOriginalImages] = useState([]);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const previewUrlsRef = useRef(new Set());

  const createPreviewUrl = (file) => {
    const url = URL.createObjectURL(file);
    previewUrlsRef.current.add(url);
    return url;
  };

  const revokePreviewUrl = (url) => {
    if (!url) return;

    URL.revokeObjectURL(url);
    previewUrlsRef.current.delete(url);
  };

  const revokeAllPreviewUrls = () => {
    previewUrlsRef.current.forEach((url) => {
      URL.revokeObjectURL(url);
    });

    previewUrlsRef.current.clear();
  };

  useEffect(() => {
    const previewUrls = previewUrlsRef.current;

    return () => {
      previewUrls.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      previewUrls.clear();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleHargaChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    const formatted = new Intl.NumberFormat("id-ID").format(Number(onlyNumbers));
    setFormData((prev) => ({ ...prev, harga_per_jam: formatted }));
  };

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    const validFiles = files.filter((file) => allowedTypes.includes(file.type));

    if (validFiles.length !== files.length) {
      alert("❌ Hanya file gambar (.jpg, .jpeg, .png, .webp) yang diperbolehkan.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    try {
      const compressedFiles = await Promise.all(
        validFiles.map((file) =>
          imageCompression(file, {
            maxSizeMB: 0.5,
            maxWidthOrHeight: 1920,
            initialQuality: 0.9,
            useWebWorker: true,
            fileType: "image/webp",
          }),
        ),
      );

      const newImages = compressedFiles.map((file) => {
        const id = crypto.randomUUID();

        return {
          id,
          file,
          preview: {
            id,
            url: createPreviewUrl(file),
          },
        };
      });

      setOriginalImages((prev) => [...prev, ...newImages.map(({ id, file }) => ({ id, file }))]);

      setGambarPreview((prev) => [...prev, ...newImages.map(({ preview }) => preview)]);
    } catch (err) {
      console.error("Gagal membuat preview gambar:", err);
      alert("Gagal memproses gambar studio.");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleThumbnailChange = async (e) => {
    const file = e.target.files[0];
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    if (!file || !allowedTypes.includes(file.type)) {
      alert("❌ Thumbnail harus berupa gambar (.jpg, .jpeg, .png, .webp).");
      e.target.value = "";
      return;
    }

    try {
      const previewCompressed = await imageCompression(file, {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 800,
        initialQuality: 0.85,
        useWebWorker: true,
        fileType: "image/webp",
      });
      const compressedFile = new File([previewCompressed], "thumbnail.webp", {
        type: "image/webp",
      });

      const newPreview = createPreviewUrl(previewCompressed);

      if (thumbnailPreview?.startsWith("blob:")) {
        revokePreviewUrl(thumbnailPreview);
      }
      setThumbnailFile(compressedFile);
      setThumbnailPreview(newPreview);
    } catch (err) {
      console.error("Gagal buat preview thumbnail:", err);
      alert("Gagal memproses thumbnail.");
    } finally {
      e.target.value = "";
    }
  };

  const handleRemoveImage = (index) => {
    const target = gambarPreview[index];

    if (!target) return;

    revokePreviewUrl(target.url);

    setOriginalImages((prev) => prev.filter((image) => image.id !== target.id));

    setGambarPreview((prev) => prev.filter((_, i) => i !== index));

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const hargaBersih = parseInt(formData.harga_per_jam.replace(/\./g, ""), 10);
    if (isNaN(hargaBersih)) return alert("Harga tidak valid.");
    if (!formData.no_telp || formData.no_telp.length < 8) return alert("No. Telepon minimal 8 digit.");
    if (!formData.latitude || !formData.longitude) return alert("Koordinat belum lengkap.");
    if (originalImages.length === 0) return alert("Minimal upload 1 gambar studio.");
    if (!thumbnailFile) return alert("Thumbnail belum dipilih.");

    const totalImageSize = thumbnailFile.size + originalImages.reduce((total, image) => total + image.file.size, 0);

    if (totalImageSize > MAX_UPLOAD_SIZE) {
      const totalSizeMB = (totalImageSize / (1024 * 1024)).toFixed(2);

      return alert(
        `Total ukuran gambar ${totalSizeMB} MB. Maksimal 3.5 MB. Silakan kurangi jumlah gambar atau kompres ulang gambar.`,
      );
    }

    const lat = parseFloat(formData.latitude);
    const lng = parseFloat(formData.longitude);
    if (isNaN(lat) || isNaN(lng)) return alert("Koordinat tidak valid.");

    const buka = formData.jam_operasional_buka;
    const tutup = formData.jam_operasional_tutup;

    const data = new FormData();
    data.append("nama", formData.nama);
    data.append("kecamatan", formData.kecamatan);
    data.append("deskripsi", formData.deskripsi);
    data.append("alamat", formData.alamat);
    data.append("no_telp", formData.no_telp);
    data.append("harga_per_jam", hargaBersih.toString());
    data.append("jam_operasional", JSON.stringify({ buka, tutup }));
    data.append("lokasi", JSON.stringify({ lat, lng }));
    data.append("thumbnail", thumbnailFile);
    originalImages.forEach(({ file }) => data.append("gambar", file));
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/studios`, {
        method: "POST",
        credentials: "include",
        body: data,
      });

      if (res.ok) {
        alert("Studio berhasil ditambahkan.");
        revokeAllPreviewUrls();
        setFormData({
          nama: "",
          kecamatan: "",
          deskripsi: "",
          alamat: "",
          no_telp: "",
          harga_per_jam: "",
          jam_operasional_buka: "00:00",
          jam_operasional_tutup: "23:59",
          latitude: "",
          longitude: "",
        });
        setGambarPreview([]);
        setOriginalImages([]);
        setThumbnailFile(null);
        setThumbnailPreview(null);
        if (fileInputRef.current) fileInputRef.current.value = "";

        // ✅ Tambahkan redirect ke Home
        navigate("/", { replace: true });
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "auto" });
        }, 100);
      } else {
        const err = await res.json();
        alert("Gagal menambahkan studio: " + err.message);
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Terjadi kesalahan saat mengirim data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Tambah Studio Baru</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-5">
        <FormInput label="Nama Studio" name="nama" value={formData.nama} onChange={handleChange} required />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kecamatan / Kabupaten</label>
          <select
            name="kecamatan"
            value={formData.kecamatan}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-red-200 outline-none"
          >
            <option value="" disabled>
              Pilih wilayah...
            </option>
            {studioLocations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <StudioImageUpload
          thumbnailPreview={thumbnailPreview}
          onThumbnailChange={handleThumbnailChange}
          imagePreviews={gambarPreview}
          onImagesChange={handleFileChange}
          onRemoveImage={handleRemoveImage}
          fileInputRef={fileInputRef}
        />

        <FormTextArea label="Deskripsi" name="deskripsi" value={formData.deskripsi} onChange={handleChange} />
        <FormInput label="Alamat Lengkap" name="alamat" value={formData.alamat} onChange={handleChange} required />
        <FormInput label="No. Telepon" name="no_telp" value={formData.no_telp} onChange={handleChange} required />
        <FormInput
          label="Harga per Jam"
          name="harga_per_jam"
          value={formData.harga_per_jam}
          onChange={handleHargaChange}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Jam Operasional</label>
          <div className="flex items-center gap-3">
            <input
              type="time"
              name="jam_operasional_buka"
              value={formData.jam_operasional_buka}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              required
            />
            <span className="text-gray-500">-</span>
            <input
              type="time"
              name="jam_operasional_tutup"
              value={formData.jam_operasional_tutup}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>
        </div>

        <FormInput
          label="Latitude (Lokasi)"
          name="latitude"
          value={formData.latitude}
          onChange={handleChange}
          required
        />
        <FormInput
          label="Longitude (Lokasi)"
          name="longitude"
          value={formData.longitude}
          onChange={handleChange}
          required
        />

        <StudioLocationPreview latitude={formData.latitude} longitude={formData.longitude} />

        <button
          type="submit"
          disabled={loading}
          className={`cursor-pointer w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {loading ? "Menyimpan..." : "Tambah Studio"}
        </button>
      </form>
    </div>
  );
}
