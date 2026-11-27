import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#0b0b0b] text-white">
      <Navbar />

      <Outlet />

      <Footer />
    </div>
  );
}
