

import { Link, NavLink } from "react-router-dom";
import { Search } from "lucide-react";

export default function Navbar() {
  return (
    <nav dir="rtl" className="w-full  bg-[#161616]">
      <div className="mx-auto flex max-w-[1600px] items-center justify-around px-6 py-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-4 flex-row-reverse ">
          <div className="text-right">
            <h1 className="text-2xl  text-white">
              عدسة
            </h1>
            <p className="mt-1 text-xs text-[#c66c08]">
              عالم التصوير الفوتوغرافي
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full  hover:scale-110 transition duration-500">
            <img
  src="/favicon.png"
  alt="عدسة"
  className="h-12 w-12 object-contain "
/>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-[#292929] bg-[#151515] p-1.5 md:flex">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-6 py-3 font-bold transition duration-300 ${
                isActive
                  ? "bg-[#ff6100] text-white"
                  : "text-gray-300 hover:text-white"
              }`
            }
          >
            الرئيسية
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `rounded-full px-5 py-2 font-bold transition duration-300 ${
                isActive
                  ? "bg-[#ff6100]  text-white"
                  : "text-gray-300 hover:text-white"
              }`
            }
          >
            المدونة
          </NavLink>

          <Link
  to="/about"
  className="rounded-full px-6 py-3 font-bold text-gray-300 transition duration-300 hover:text-white"
>
  من نحن
</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6  ">
          <Link
            to=""
            aria-label="تصفح المقالات"
            className="text-gray-400 transition duration-300 hover:text-orange-500 "
          >
            <Search size={23} className=" hover:border-1 border-[#e8e8e8] hover:bg-white/10" />
          </Link>

          <Link
            to="/blog"
            className="rounded-full bg-[#ee5f0e] px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-2"
          >
            ابدأ القراءة
          </Link>
        </div>

      </div>
    </nav>
  );
}
