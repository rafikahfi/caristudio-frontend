import { Link } from "react-router-dom";

const FOOTER_NAV_ITEMS = [
  { label: "Beranda", path: "/" },
  { label: "Tentang Kami", path: "/tentang" },
  { label: "Semua Studio", path: "/hasil" },
];

const STUDIO_NAV_ITEMS = [
  { label: "Jelajahi Studio", path: "/hasil" },
  { label: "Temukan Lokasi", path: "/hasil" },
  { label: "Lihat Informasi Studio", path: "/hasil" },
];

const FOOTER_LINK_CLASS = "text-sm text-gray-600 transition-colors hover:text-merah";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-merah px-6 py-8 sm:px-9 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-16 h-44 w-44 rounded-full border-[18px] border-white/10"
          />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-widest text-white/80 uppercase">SAATNYA MULAI BERKARYA</p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Temukan Studio Musik, Mulai Ceritakan Karyamu.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Jelajahi berbagai studio musik di Bekasi dan temukan ruang yang tepat untuk berkarya.
              </p>
            </div>

            <Link
              to="/hasil"
              className="inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-merah transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Jelajahi Studio</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Main Footer */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-b border-gray-200 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Information */}
          <div className="lg:col-span-6">
            <Link
              to="/"
              className="inline-flex items-center text-2xl font-bold text-gray-800 transition-colors hover:text-merah"
            >
              <span className="font-oswald">CariStudio</span>
              <span className="ml-1.5 h-2 w-2 rounded-full bg-merah" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
              CariStudio hadir untuk membantu musisi menemukan studio musik dengan lebih mudah. Lihat informasi lokasi,
              harga, dan detail studio sebelum menentukan pilihan.
            </p>

            <p className="mt-5 text-xs font-semibold tracking-wide text-merah">TEMUKAN. BERKARYA. BERMUSIK.</p>
          </div>

          {/* Website Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-merah uppercase">JELAJAHI</h3>

            <ul className="mt-4 space-y-3">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-merah uppercase">CARI STUDIO</h3>

            <ul className="mt-4 space-y-3">
              {STUDIO_NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CariStudio. All Rights Reserved.</p>

          <p className="font-medium text-gray-600">Temukan. Berkarya. Bermusik.</p>
        </div>
      </div>
    </footer>
  );
}
