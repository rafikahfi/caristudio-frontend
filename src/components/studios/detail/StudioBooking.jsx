import { useState } from "react";

function StudioBooking({ studio, formVisible }) {
  const [jamMulai, setJamMulai] = useState("");
  const [durasi, setDurasi] = useState("");

  // Mengubah format jam menjadi total menit
  const parseTime = (timeStr) => {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  };

  // Validasi waktu pemesanan berdasarkan jam operasional
  const isWithinOperationalHours = () => {
    if (!studio?.jam_operasional || !jamMulai || !durasi) return false;

    const bukaStr = studio.jam_operasional.buka;
    const tutupStr = studio.jam_operasional.tutup;
    const durasiJam = parseInt(durasi, 10);

    if (!bukaStr || !tutupStr || isNaN(durasiJam) || durasiJam <= 0) {
      return false;
    }

    const buka = parseTime(bukaStr);
    const tutup = parseTime(tutupStr);
    const mulai = parseTime(jamMulai);
    const selesaiRaw = mulai + durasiJam * 60;

    // Studio beroperasi pada hari yang sama
    if (buka < tutup) {
      return mulai >= buka && selesaiRaw <= tutup;
    }

    // Studio beroperasi melewati tengah malam
    const bukaAdj = buka;
    const tutupAdj = tutup + 1440;
    const mulaiAdj = mulai < buka ? mulai + 1440 : mulai;
    const selesaiAdj = mulaiAdj + durasiJam * 60;

    return mulaiAdj >= bukaAdj && selesaiAdj <= tutupAdj;
  };

  // Membuat pesan WhatsApp
  const generateWhatsAppLink = () => {
    if (!studio?.no_telp || !studio?.nama || !jamMulai || !durasi) {
      return null;
    }

    let phone = studio.no_telp.replace(/\D/g, "");

    if (phone.startsWith("0")) {
      phone = "62" + phone.slice(1);
    }

    const pesan = `Halo, gua mau booking studio musik di *${studio.nama}*.\n\nJam mulai: ${jamMulai}\nDurasi: ${durasi} jam\n\nKosong ga?\nMohon konfirmasinya ya, terima kasih`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(pesan)}`;
  };

  // Konfirmasi pemesanan
  const handlePesanClick = (e) => {
    e.preventDefault();

    if (!jamMulai || !durasi) {
      alert("Harap lengkapi jam mulai dan durasi sebelum memesan.");
      return;
    }

    if (!isWithinOperationalHours()) {
      alert("Jam mulai atau selesai berada di luar jam operasional studio.");
      return;
    }

    const lanjut = window.confirm("Kamu akan diarahkan ke WhatsApp. Lanjutkan?");

    if (!lanjut) return;

    const waLink = generateWhatsAppLink();

    if (waLink) {
      window.open(waLink, "_blank");
    }
  };

  // Menyalin pesan WhatsApp
  const handleCopyMessage = async () => {
    if (!jamMulai || !durasi) {
      alert("Harap lengkapi jam mulai dan durasi sebelum menyalin pesan.");
      return;
    }

    const pesan = `Halo, gua mau booking studio musik di *${studio.nama}*.\n\nJam mulai: ${jamMulai}\nDurasi: ${durasi} jam\n\nKosong ga?\nMohon konfirmasinya ya, terima kasih`;

    try {
      await navigator.clipboard.writeText(pesan);
      alert("✅ Pesan berhasil disalin!\nSilakan tempel (paste) di WhatsApp secara manual.");
    } catch (err) {
      console.error("Gagal menyalin pesan:", err);
      alert("Gagal menyalin pesan. Silakan coba lagi.");
    }
  };

  return (
    <>
      {/* Form Pemesanan */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          formVisible ? "max-h-[999px] opacity-100 mt-6" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jam Mulai</label>

            <input
              type="time"
              value={jamMulai}
              onChange={(e) => setJamMulai(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Durasi (jam)</label>

            <input
              type="number"
              min="1"
              value={durasi}
              onChange={(e) => {
                const value = parseInt(e.target.value, 10);
                setDurasi(isNaN(value) ? "" : value.toString());
              }}
              className="w-full border rounded-lg px-4 py-2 text-sm"
              placeholder="Contoh: 2"
            />
          </div>

          <div className="md:col-span-2 mt-4 text-center flex flex-col items-center gap-3">
            <p className="text-sm text-gray-500">
              ⚠️ Jika pesan tidak muncul di WhatsApp, simpan dulu kontak studio lalu ulangi pemesanan.
            </p>

            <button
              type="button"
              onClick={handlePesanClick}
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-semibold w-full sm:w-auto cursor-pointer"
            >
              Konfirmasi & Pesan via WhatsApp
            </button>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="text-sm text-gray-600 underline hover:text-gray-800 mt-2 mb-6 cursor-pointer"
            >
              Salin pesan saja
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudioBooking;
