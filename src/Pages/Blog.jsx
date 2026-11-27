
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  Newspaper,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useBlogs } from "../data";
import BlogCard from "../Components/BlogCard";

const PER_PAGE = 6;
const ALL = "جميع المقالات";

export default function Blog() {
  const { blogs } = useBlogs();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || ALL;

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState("grid");

  const categories = useMemo(
    () => [ALL, ...new Set(blogs.map((b) => b.category).filter(Boolean))],
    [blogs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return blogs.filter((b) => {
      const matchCategory =
        activeCategory === ALL || b.category === activeCategory;

      const matchQuery =
        !q ||
        [b.title, b.excerpt, b.description]
          .filter(Boolean)
          .some((text) => text.toLowerCase().includes(q));

      return matchCategory && matchQuery;
    });
  }, [blogs, activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);

  const visible = filtered.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  const goToPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectCategory = (category) => {
    setPage(1);

    if (category === ALL) {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const pageBtn =
    "grid h-9 w-9 place-items-center rounded-lg border border-[#292929] bg-[#141414] text-xs text-gray-400 transition hover:border-orange-500 hover:text-white";

  return (
    <main className="min-h-screen bg-[#080808] text-white" dir="rtl">

      {/* Hero */}
      <section
        className="
          relative overflow-hidden border-b border-[#1c1c1c]
          [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)]
          [background-size:64px_64px]
        "
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.18),transparent_65%)]" />

        <div className="relative mx-auto max-w-[1160px] px-6 py-20 text-center">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#5a3a1c] bg-[#1d130b] px-5 py-2 text-xs text-orange-400">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <Newspaper size={14} />
            مدونتنا
          </span>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            استكشف{" "}
            <span className="bg-gradient-to-l from-orange-500 to-amber-400 bg-clip-text text-transparent">
              مقالاتنا
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-gray-400 sm:text-lg">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="border-b border-[#1c1c1c]">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full lg:w-[304px]">
            <Search
              size={17}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="ابحث في المقالات..."
              className="h-[47px] w-full rounded-xl border border-[#292929] bg-[#121212] pr-11 pl-4 text-sm text-white placeholder:text-gray-500 focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const active = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  className={`h-[35px] rounded-lg px-5 text-xs font-bold transition ${
                    active
                      ? "bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                      : "border border-[#292929] bg-[#141414] text-gray-400 hover:border-orange-500 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Results */}
      <section className="mx-auto max-w-[1160px] px-6 py-12">

        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-gray-400">
            عرض <strong className="text-white">{filtered.length}</strong> مقالات
          </p>

          <div className="flex items-center gap-1 rounded-xl border border-[#292929] bg-[#121212] p-1">
            <button
              type="button"
              aria-label="عرض شبكي"
              onClick={() => setView("grid")}
              className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                view === "grid"
                  ? "bg-orange-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <LayoutGrid size={15} />
            </button>

            <button
              type="button"
              aria-label="عرض قائمة"
              onClick={() => setView("list")}
              className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                view === "list"
                  ? "bg-orange-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <List size={15} />
            </button>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-3xl border border-[#292929] bg-[#141414] py-20 text-center text-gray-400">
            لا توجد مقالات مطابقة لبحثك
          </div>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                : "grid grid-cols-1 gap-6"
            }
          >
            {visible.map((blog) => (
              <BlogCard
                key={blog.id}
                b={blog}
                view={view}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">

              <button
                type="button"
                aria-label="السابق"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                className={`${pageBtn} disabled:cursor-not-allowed disabled:opacity-40`}
              >
                <ChevronRight size={16} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => goToPage(p)}
                  className={
                    p === currentPage
                      ? "grid h-9 w-9 place-items-center rounded-lg bg-orange-500 text-xs font-bold text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                      : pageBtn
                  }
                >
                  {p}
                </button>
              ))}

              <button
                type="button"
                aria-label="التالي"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
                className={`${pageBtn} disabled:cursor-not-allowed disabled:opacity-40`}
              >
                <ChevronLeft size={16} />
              </button>
            </div>

            <p className="text-[11px] text-gray-600">
              صفحة {currentPage} من {totalPages}
            </p>
          </div>
        )}

      </section>
    </main>
  );
}
