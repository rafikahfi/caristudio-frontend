export default function AboutUs() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
      {/* Page Heading */}
      <div className="mb-12">
        <p className="text-sm font-semibold tracking-widest text-merah uppercase mb-3">TENTANG CARISTUDIO</p>

        <h1 className="text-4xl sm:text-5xl font-bold text-merah">Mengenal CariStudio Lebih Dekat</h1>

        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-600">
          Membantu musisi menemukan ruang untuk berkreasi, berlatih, dan menghasilkan karya terbaik.
        </p>
      </div>

      {/* Website Description */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Temukan Studio Musik dengan Lebih Mudah</h2>

        <p className="text-base leading-relaxed text-gray-600">
          <span className="text-merah font-bold">CariStudio</span> merupakan platform pencarian studio musik berbasis
          web yang membantu pengguna menemukan berbagai studio musik di wilayah Bekasi dan sekitarnya. Melalui platform
          ini, pengguna dapat melihat informasi studio, mulai dari lokasi, fasilitas, harga sewa, hingga detail lainnya
          sebelum melakukan pemesanan. Kami ingin menghadirkan pengalaman pencarian studio musik yang lebih praktis dan
          mudah diakses.
        </p>
      </section>

      {/* Background */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Berawal dari Sebuah Kebutuhan</h2>

        <p className="text-base leading-relaxed text-gray-600">
          Menemukan studio musik yang sesuai dengan kebutuhan terkadang membutuhkan waktu dan informasi yang tidak
          sedikit. Berangkat dari permasalahan tersebut, CariStudio dikembangkan sebagai solusi untuk menghubungkan
          musisi dengan berbagai studio musik melalui satu platform digital. Proyek ini juga merupakan bagian dari
          pengembangan tugas akhir yang berfokus pada penerapan teknologi pencarian berbasis web.
        </p>
      </section>

      {/* Contact */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">Mari Terhubung</h2>

        <p className="text-base leading-relaxed text-gray-600 mb-5">
          Punya pertanyaan, saran, atau tertarik untuk berkolaborasi dengan CariStudio? Kami terbuka untuk berbagai
          masukan dan kesempatan kerja sama.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {/* Instagram */}
          <a
            href="https://instagram.com/rkahfiy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kunjungi Instagram @rkahfiy"
            className="inline-flex items-center gap-2.5 rounded-full border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-merah hover:bg-red-50 hover:text-merah"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
            </svg>

            <span>@rkahfiy</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/rafikahfi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kunjungi GitHub rafikahfi"
            className="inline-flex items-center gap-2.5 rounded-full border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-merah hover:bg-red-50 hover:text-merah"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.38 3.3 1.69.1-.73.39-1.22.7-1.5-2.5-.29-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.31-2.64 5.25-5.15 5.53.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"
              />
            </svg>

            <span>rafikahfi</span>
          </a>
        </div>
      </section>
    </div>
  );
}
