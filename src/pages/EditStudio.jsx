import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";
import { getStudioById, updateStudio, deleteStudio } from "../services/studioAPI";
import NotAuthorized from "./NotAuthorized";
import { districts, regencies } from "../data/locations";
import { FormInput, FormTextArea } from "../components/studios/forms/StudioFormFields";
import StudioLocationPreview from "../components/studios/forms/StudioLocationPreview";
import StudioImageUpload from "../components/studios/forms/StudioImageUpload";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const MAX_UPLOAD_SIZE = 3.5 * 1024 * 1024; // 3.5 MB

export default function EditStudio() {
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

  if (!isAdmin) return <NotAuthorized />;

  return <EditStudioForm />;
}

function EditStudioForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const studioLocations = [...districts, ...regencies];

  const [formData, setFormData] = useState({
    nama: "",
    kecamatan: "",
    deskripsi: "",
    alamat: "",
    no_telp: "",
    harga_per_jam: "",
    jam_operasional_buka: "",
    jam_operasional_tutup: "",
    latitude: "",
    longitude: "",
  });

  const [gambarPreview, setGambarPreview] = useState([]);
  const [gambarBaruAsli, setGambarBaruAsli] = useState([]);
  const [gambarLama, setGambarLama] = useState([]);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getStudioById(id);
        if (!data) return alert("Data studio tidak ditemukan!");

        const lat = data.lokasi?.lat ?? data.lokasi?.latitude ?? "";
        const lng = data.lokasi?.lng ?? data.lokasi?.longitude ?? "";

        setFormData({
          nama: data.nama || "",
          kecamatan: data.kecamatan || "",
          deskripsi: data.deskripsi || "",
          alamat: data.alamat || "",
          no_telp: data.no_telp || "",
          harga_per_jam: new Intl.NumberFormat("id-ID").format(data.harga_per_jam || 0),
          jam_operasional_buka: data.jam_operasional?.buka || "",
          jam_operasional_tutup: data.jam_operasional?.tutup || "",
          latitude: lat.toString(),
          longitude: lng.toString(),
        });

        // === Gambar Lama (Studio)
        const lama = (data.gambar || []).map((path, index) => {
          const fullURL = path.startsWith("http") ? path : `${BASE_URL}/${path.replace(/^\/?/, "")}`;

          return {
            id: `old-${index}`,
            url: fullURL,
            name: path,
            isLama: true,
          };
        });
        setGambarLama(lama);
        setGambarPreview(lama);

        // === Thumbnail
        if (data.thumbnail) {
          const fullThumbURL = data.thumbnail.startsWith("http")
            ? data.thumbnail
            : `${BASE_URL}/${data.thumbnail.replace(/^\/?/, "")}`;
          setThumbnailPreview(fullThumbURL);
        }
      } catch (err) {
        console.error("Gagal mengambil data studio:", err);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleHargaChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    const formatted = new Intl.NumberFormat("id-ID").format(Number(onlyNumbers));
    setFormData((prev) => ({ ...prev, harga_per_jam: formatted }));
  };

  const handleThumbnailChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("❌ Thumbnail harus berupa gambar (.jpg, .jpeg, .png, .webp).");
      e.target.value = "";
      return;
    }

    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 800,
        initialQuality: 0.85,
        useWebWorker: true,
        fileType: "image/webp",
      });

      const originalName = file.name.replace(/\.[^/.]+$/, "");
      const fixedFile = new File([compressed], originalName + ".webp", {
        type: "image/webp",
      });

      const newPreview = createPreviewUrl(fixedFile);

      if (thumbnailPreview?.startsWith("blob:")) {
        revokePreviewUrl(thumbnailPreview);
      }

      setThumbnailFile(fixedFile);
      setThumbnailPreview(newPreview);
    } catch (err) {
      console.error("Gagal kompres thumbnail:", err);
      alert("Gagal memproses thumbnail.");
    } finally {
      e.target.value = "";
    }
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

      const newImages = compressedFiles.map((file, index) => {
        const id = crypto.randomUUID();

        return {
          id,
          file,
          preview: {
            id,
            url: createPreviewUrl(file),
            name: validFiles[index].name,
            isLama: false,
          },
        };
      });

      setGambarBaruAsli((prev) => [...prev, ...newImages.map(({ id, file }) => ({ id, file }))]);

      setGambarPreview((prev) => [...prev, ...newImages.map(({ preview }) => preview)]);
    } catch (err) {
      console.error("Gagal membuat preview gambar:", err);
      alert("Gagal memproses gambar studio.");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemoveImage = (index) => {
    const target = gambarPreview[index];

    if (!target) return;

    if (!target.isLama) {
      revokePreviewUrl(target.url);

      setGambarBaruAsli((prev) => prev.filter((image) => image.id !== target.id));
    } else {
      setGambarLama((prev) => prev.filter((image) => image.id !== target.id));
    }

    setGambarPreview((prev) => prev.filter((_, i) => i !== index));

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const hargaBersih = parseInt(formData.harga_per_jam.replace(/\./g, ""), 10);
    if (isNaN(hargaBersih)) return alert("Harga tidak valid.");
    if (!formData.latitude || !formData.longitude) return alert("Koordinat lokasi belum lengkap.");
    if (!formData.jam_operasional_buka || !formData.jam_operasional_tutup)
      return alert("Jam operasional belum lengkap.");

    const totalImageSize =
      (thumbnailFile instanceof File ? thumbnailFile.size : 0) +
      gambarBaruAsli.reduce((total, image) => total + image.file.size, 0);

    if (totalImageSize > MAX_UPLOAD_SIZE) {
      const totalSizeMB = (totalImageSize / (1024 * 1024)).toFixed(2);

      return alert(
        `Total ukuran gambar ${totalSizeMB} MB. Maksimal 3.5 MB. Silakan kurangi jumlah gambar atau kompres ulang gambar.`,
      );
    }

    const form = new FormData();
    form.append("nama", formData.nama);
    form.append("kecamatan", formData.kecamatan);
    form.append("deskripsi", formData.deskripsi);
    form.append("alamat", formData.alamat);
    form.append("no_telp", formData.no_telp);
    form.append("harga_per_jam", hargaBersih.toString());
    form.append(
      "jam_operasional",
      JSON.stringify({ buka: formData.jam_operasional_buka, tutup: formData.jam_operasional_tutup }),
    );
    form.append("lokasi", JSON.stringify({ lat: formData.latitude, lng: formData.longitude }));
    form.append("gambarLama", JSON.stringify(gambarLama.map((g) => g.name)));

    gambarBaruAsli.forEach(({ file }) => form.append("gambar", file));
    if (thumbnailFile instanceof File) form.append("thumbnail", thumbnailFile);
    try {
      const res = await updateStudio(id, form);
      if (res) {
        alert("Studio berhasil diperbarui.");
        revokeAllPreviewUrls();
        navigate("/hasil", { replace: true });

        setTimeout(() => {
          window.scrollTo(0, 0);
        }, 100);
      } else {
        alert("Gagal memperbarui studio.");
      }
    } catch (err) {
      console.error("Gagal mengirim form:", err);
      alert("Terjadi kesalahan saat memperbarui studio.");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Yakin ingin menghapus studio ini?")) return;
    try {
      await deleteStudio(id);
      alert("Studio berhasil dihapus.");
      navigate("/hasil", { replace: true });
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
      }, 100);
    } catch (err) {
      console.error("Gagal menghapus studio:", err);
      alert("Terjadi kesalahan saat menghapus studio.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Edit Studio</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-5">
        <FormInput label="Nama Studio" name="nama" value={formData.nama} onChange={handleChange} required />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kecamatan / Kabupaten</label>
          <select
            name="kecamatan"
            value={formData.kecamatan}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2"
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
          isEdit={true}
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
          className="cursor-pointer w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
        >
          Perbarui Studio
        </button>

        <button
          type="button"
          onClick={handleDelete}
          className="cursor-pointer w-full mt-3 bg-white hover:bg-red-100 text-red-600 border border-red-400 font-semibold py-2 px-4 rounded-lg transition duration-200"
        >
          Hapus Studio
        </button>
      </form>
    </div>
  );
}
