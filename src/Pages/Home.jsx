
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Info,
  Newspaper,
  Users,
  Folder,
  PenTool,
  Sun,
  User,
  Mountain,
  SlidersHorizontal,
  Settings,
} from "lucide-react";

import { useBlogs } from "../data";
import BlogCard from "../Components/BlogCard";
import FeaturedCard from "../Components/FeaturedCard";
import SectionHead from "../Components/SectionHead";
import Newsletter from "../Components/Newsletter";

const stats = [
  { icon: Newspaper, number: "50+", label: "مقالة" },
  { icon: Users, number: "+10 ألف", label: "قارئ" },
  { icon: Folder, number: "4", label: "تصنيفات" },
  { icon: PenTool, number: "6", label: "كاتب" },
];

const categoryIcons = {
  "إضاءة": Sun,
  "بورتريه": User,
  "مناظر طبيعية": Mountain,
  "تقنيات": SlidersHorizontal,
  "معدات": Settings,
};

export default function Home() {
  const { blogs } = useBlogs();

  const featured = (
    blogs.some((blog) => blog.featured)
      ? blogs.filter((blog) => blog.featured)
      : blogs
  ).slice(0, 3);

  const latest = blogs.slice(0, 3);

  const categories = [
    ...new Set(blogs.map((blog) => blog.category)),
  ].filter(Boolean);

  return (
    <main className="min-h-screen bg-[#080808] text-white" dir="rtl">

      {/* Hero Section */}
      <section
        className="
          relative overflow-hidden
          bg-[#080808]
          [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)]
          [background-size:64px_64px]
        "
      >
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.10),transparent_65%)]" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#fd5c00] bg-[#fd5c00]/10 px-5 py-2 text-sm text-white-500 mb-8">
            <span className="w-2 h-2 rounded-full bg-orange-600" />
            مرحباً بك في عدسة
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
            اكتشف{" "}
            <span className="text-[#fa9e1e]">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-gray-500 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto mt-8">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <Link
              to="/blog"
              className="inline-flex items-center gap-3 rounded-full bg-[#f66e14] px-8 py-4 font-bold text-white hover:-translate-y-1 transition duration-300"
            >
              استكشف المقالات
              <ArrowLeft size={19} className="hover:-translate-x-3 duration-300" />
            </Link>

            
            <a
            
              href="#featured"
              className="inline-flex flex-row-reverse items-center gap-3 rounded-full border border-[#303030] px-8 py-4 text-gray-300 hover:border-orange-600 hover:bg-[#fd5c00]/20 hover:text-orange-400 transition duration-300"
            >
              اعرف المزيد
              <Info size={19} />
            </a>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto ">

            {stats.map(({ icon: Icon, number, label }) => (
              <div
                key={label}
                className="rounded-3xl border border-[#292929] bg-[#151515] py-7 px-4  transition duration-300 hover:-translate-y-1"
              >
                <Icon
                  size={27}
                  className="mx-auto mb-3 text-[#f66e14]"
                />

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#fa9d1d]">
                  {number}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  {label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section
        id="featured"
        className="max-w-7xl mx-auto px-5 sm:px-8 py-20"
      >
        <SectionHead
          tag="مميز"
          title="مقالات مختارة"
          sub="محتوى منتقى لبدء رحلة تعلمك"
          linkText="عرض الكل ←"
        />

        <div className="flex flex-col gap-7 mt-10">
          {featured.map((blog) => (
            <FeaturedCard key={blog.id} b={blog} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-[#101010] border-y border-[#222222]">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#fd5c00] bg-[#fd5c00]/10 px-5 py-3  text-md text-orange-500 mb-5">
            <span className="w-2 h-2 rounded-full bg-orange-600" />
            التصنيفات
          </span>

          <h2 className="text-5xl sm:text-5xl font-extrabold mb-4">
            استكشف حسب الموضوع
          </h2>

          <p className="text-gray-400 text-base sm:text-lg mb-12">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-right">

            {categories.map((category) => {
              const Icon = categoryIcons[category] ?? Settings;

              const count = blogs.filter(
                (blog) => blog.category === category
              ).length;

              return (
                <Link
                  key={category}
                  to={`/blog?category=${encodeURIComponent(category)}`}
                  className="group rounded-3xl border border-[#292929] bg-[#171717] p-6 hover:bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400  hover:-translate-y-1 transition duration-300"
                >

                  <span className="w-12 h-12 rounded-xl bg-[#21170f] grid place-items-center text-orange-600 mb-6 group-hover:bg-white/20 group-hover:text-white transition">
                    <Icon size={23} />
                  </span>

                  <h3 className="text-white text-lg font-bold mb-2">
                    {category}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {count} مقالة
                  </p>

                </Link>
              );
            })}

          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">

        <SectionHead
          tag="الأحدث"
          title="أحدث المقالات"
          sub="محتوى جديد طازج من المطبعة"
          linkText="عرض جميع المقالات ←"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

          {latest.map((blog) => (
            <BlogCard key={blog.id} b={blog} />
          ))}

        </div>

      </section>
<Newsletter />
    </main>
  );
}
