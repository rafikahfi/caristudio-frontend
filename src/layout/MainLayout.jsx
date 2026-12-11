import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import { Outlet } from "react-router-dom";

import "@radix-ui/themes/styles.css";
export default function MainLayout() {
  return (
    <main className="font-poppins">
      <ScrollToTop />
      <Navbar />
      <div className="2xl:container mx-auto px-6 pt-25 py-5 min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </main>
  );
}
