


import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Home,
  ChevronLeft,
  Calendar,
  Clock,
  List,
  Camera,
  Mail,
  Tags,
  Share2,
  Link2,
  Images,
  ArrowLeft,
  Check,
} from "lucide-react";

import { useBlogs } from "../data";

/* ======================== Helpers ======================== */

function getAuthor(blog) {
  const author = blog.author;

  if (author && typeof author === "object") {
    return {
      name: author.name || "",
      role: author.role || "",
      avatar: author.avatar || author.image || "",
      bio: author.bio || "",
    };
  }

  return {
    name: author || blog.authorName || "",
    role: blog.authorRole || "",
    avatar: blog.authorAvatar || blog.authorImage || "",
    bio: blog.authorBio || "",
  };
}

// تحويل محتوى المقال النصي إلى مقدمة وأقسام
function getArticleContent(content) {
  if (!content) {
    return { intro: "", sections: [] };
  }

  if (typeof content !== "string") {
    return { intro: "", sections: [] };
  }

  const lines = content.split("\n");
  let introLines = [];
  let sections = [];
  let currentSection = null;

  lines.forEach((line) => {
    const trimmedLine = line.trim();

    if (trimmedLine.startsWith("## ")) {
      if (currentSection) {
        sections.push(currentSection);
      }

      currentSection = {
        id: `section-${sections.length + 1}`,
        title: trimmedLine.replace(/^##\s*/, ""),
        text: "",
      };
    } else if (currentSection) {
      currentSection.text += line + "\n";
    } else {
      introLines.push(line);
    }
  });

  if (currentSection) {
    sections.push(currentSection);
  }

  sections = sections.map((section) => ({
    ...section,
    text: section.text.trim(),
  }));

  return {
    intro: introLines.join("\n").trim(),
    sections,
  };
}

function formatRead(value) {
  if (!value) return "";

  return /^\d+$/.test(String(value).trim())
    ? `${value} دقائق للقراءة`
    : String(value);
}

function formatDate(value, withYear = true) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

/* ======================== Social Icons ======================== */

const WhatsappIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.8a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87ZM20.5 3.45A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.45Z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const XIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* ======================== Small Components ======================== */

function IconBox({ children, size = "h-10 w-10" }) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-xl border border-orange-500/40 bg-orange-500/10 text-orange-500`}>
      {children}
    </span>
  );
}

function Avatar({ src, name, className = "h-6 w-6" }) {
  return src ? (
    <img
      src={src}
      alt={name}
      className={`${className} rounded-full object-cover`}
    />
  ) : (
    <span className={`${className} grid place-items-center rounded-full bg-gradient-to-br from-orange-400 to-orange-700 text-[10px] font-bold text-white`}>
      {name?.[0] || "؟"}
    </span>
  );
}

/* ======================== Blog Details Page ======================== */

export default function BlogDetails() {
  const { id } = useParams();
  const { blogs } = useBlogs();
  const [copied, setCopied] = useState(false);

  // البحث باستخدام id أو slug
  const blog = blogs.find(
    (item) =>
      String(item.id) === String(id) ||
      String(item.slug) === String(id)
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const related = useMemo(() => {
    if (!blog) return [];

    const sameCategory = blogs.filter(
      (item) =>
        item.id !== blog.id &&
        item.category === blog.category
    );

    const otherCategories = blogs.filter(
      (item) =>
        item.id !== blog.id &&
        item.category !== blog.category
    );

    return [...sameCategory, ...otherCategories].slice(0, 3);
  }, [blogs, blog]);

  // أثناء تحميل البيانات
  if (blogs.length === 0) {
    return (
      <main dir="rtl" className="grid min-h-[60vh] place-items-center bg-[#080808] text-white">
        <p className="text-orange-500">جاري تحميل المقال...</p>
      </main>
    );
  }

  // لو المقال غير موجود
  if (!blog) {
    return (
      <main dir="rtl" className="grid min-h-[60vh] place-items-center bg-[#080808] px-6 text-center text-white">
        <div>
          <p className="mb-6 text-gray-400">المقال غير موجود</p>
          <Link to="/blog" className="rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white">
            العودة للمدونة
          </Link>
        </div>
      </main>
    );
  }

  const author = getAuthor(blog);

  // قراءة المحتوى من JSON
  const articleContent = getArticleContent(blog.content);
  const sections = articleContent.sections;

  const intro =
    blog.intro ||
    blog.description ||
    articleContent.intro;

  const readText = formatRead(
    blog.readTime || blog.read_time || blog.readingTime
  );

  const dateFull = formatDate(blog.date);
  const dateShort = formatDate(blog.date, false);

  const tags =
    Array.isArray(blog.tags) && blog.tags.length
      ? blog.tags
      : blog.category
        ? [blog.category]
        : [];

  const pageUrl = window.location.href;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const shareBtn =
    "grid h-10 w-10 place-items-center rounded-lg border border-[#2a2a2a] bg-[#1b1b1b] text-gray-300 transition hover:border-orange-500 hover:text-orange-500";

  return (
    <main dir="rtl" className="min-h-screen bg-[#080808] text-white">

      {/* ================= Hero ================= */}

      <section className="relative overflow-hidden">

        <img
          src={blog.image}
          alt={blog.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-[#080808]/20" />

        <div className="relative mx-auto flex min-h-[480px] max-w-[1000px] flex-col justify-end px-6 pb-14 pt-24">

          {/* Breadcrumb */}

          <nav className="absolute right-6 top-8 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-[11px] text-gray-300 backdrop-blur">

            <Link to="/" aria-label="الرئيسية" className="hover:text-orange-400">
              <Home size={13} />
            </Link>

            <ChevronLeft size={12} className="text-gray-500" />

            <Link to="/blog" className="hover:text-orange-400">
              المدونة
            </Link>

            <ChevronLeft size={12} className="text-gray-500" />

            <Link
              to={`/blog?category=${encodeURIComponent(blog.category || "")}`}
              className="text-orange-500"
            >
              {blog.category}
            </Link>

          </nav>

          {/* Meta */}

          <div className="mb-5 flex flex-wrap items-center gap-4 text-xs text-gray-300">

            {blog.category && (
              <span className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold text-white">
                {blog.category}
              </span>
            )}

            {dateFull && (
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-orange-500" />
                {dateFull}
              </span>
            )}

            {readText && (
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-orange-500" />
                {readText}
              </span>
            )}

          </div>

          <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.35] sm:text-5xl">
            {blog.title}
          </h1>

          {/* Author */}

          {author.name && (
            <div className="mt-7 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/40 py-3 pl-6 pr-4 backdrop-blur">

              <Avatar
                src={author.avatar}
                name={author.name}
                className="h-12 w-12 border-2 border-orange-500/60"
              />

              <div>
                <p className="text-sm font-bold">{author.name}</p>
                {author.role && (
                  <p className="text-[11px] text-gray-400">
                    {author.role}
                  </p>
                )}
              </div>

            </div>
          )}

        </div>
      </section>

      {/* ================= Body ================= */}

      <div className="mx-auto max-w-[1000px] px-6 pb-20 pt-8">

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_275px]">

          {/* Article */}

          <article className="min-w-0">

            {blog.excerpt && (
              <blockquote className="mb-8 rounded-2xl border border-orange-500/25 bg-gradient-to-l from-orange-500/10 to-[#1a1109] px-6 py-5 text-sm italic leading-8 text-orange-100/90">
                “{blog.excerpt}”
              </blockquote>
            )}

            {/* Intro from content */}

            {intro && (
              <p className="mb-10 whitespace-pre-line text-sm leading-8 text-gray-300">
                {intro}
              </p>
            )}

            {/* Content Sections */}

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="mb-9 scroll-mt-28"
              >

                <div className="mb-4 flex items-center gap-3">

                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-500 text-[#2a1200]">
                    <Camera size={16} />
                  </span>

                  <h2 className="text-2xl font-extrabold">
                    {section.title}
                  </h2>

                </div>

                <p className="whitespace-pre-line text-sm leading-8 text-gray-300">
                  {section.text}
                </p>

              </section>
            ))}

            {/* Tags */}

            {tags.length > 0 && (
              <div className="mt-10 rounded-2xl border border-[#262626] bg-[#111] p-6">

                <div className="mb-5 flex items-center gap-3">

                  <IconBox size="h-9 w-9">
                    <Tags size={16} />
                  </IconBox>

                  <h3 className="text-sm font-bold">الوسوم</h3>

                </div>

                <div className="flex flex-wrap gap-2">

                  {tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-1.5 text-xs text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))}

                </div>
              </div>
            )}

            {/* Share */}

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#262626] bg-[#111] px-6 py-5">

              <div className="flex items-center gap-3">

                <IconBox size="h-9 w-9">
                  <Share2 size={16} />
                </IconBox>

                <h3 className="text-sm font-bold">شارك المقال</h3>

              </div>

              <div className="flex items-center gap-2">

                <a
                  aria-label="إكس"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(blog.title)}`}
                  className={shareBtn}
                >
                  <XIcon size={15} />
                </a>

                <a
                  aria-label="لينكدإن"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`}
                  className={shareBtn}
                >
                  <LinkedinIcon size={15} />
                </a>

                <a
                  aria-label="واتساب"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/?text=${encodeURIComponent(`${blog.title} ${pageUrl}`)}`}
                  className={shareBtn}
                >
                  <WhatsappIcon size={15} />
                </a>

                <button
                  type="button"
                  aria-label="نسخ الرابط"
                  onClick={copyLink}
                  className={shareBtn}
                >
                  {copied ? (
                    <Check size={15} className="text-orange-500" />
                  ) : (
                    <Link2 size={15} />
                  )}
                </button>

              </div>
            </div>

            {/* Author Box */}

            {author.name && (
              <div className="mt-5 flex items-center gap-5 rounded-2xl border border-[#262626] bg-[#111] p-6">

                <Avatar
                  src={author.avatar}
                  name={author.name}
                  className="h-24 w-24 shrink-0 rounded-xl border-2 border-orange-500/60"
                />

                <div className="min-w-0">

                  <p className="mb-1 text-[10px] font-bold text-orange-500">
                    كاتب المقال
                  </p>

                  <h3 className="text-xl font-extrabold">
                    {author.name}
                  </h3>

                  {author.role && (
                    <p className="mb-2 text-xs text-gray-500">
                      {author.role}
                    </p>
                  )}

                  {author.bio && (
                    <p className="text-xs leading-6 text-gray-400">
                      {author.bio}
                    </p>
                  )}

                </div>
              </div>
            )}

          </article>

          {/* Sidebar */}

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">

            {/* Table of Contents */}

            {sections.length > 0 && (
              <div className="rounded-2xl border border-[#262626] bg-[#111] p-6">

                <div className="mb-6 flex items-center gap-3">

                  <IconBox size="h-9 w-9">
                    <List size={16} />
                  </IconBox>

                  <h3 className="text-sm font-bold">
                    محتويات المقال
                  </h3>

                </div>

                <ul className="space-y-5">

                  {sections.map((section, index) => (
                    <li key={section.id}>

                      <a
                        href={`#${section.id}`}
                        className="flex items-center gap-3 text-xs text-gray-400 transition hover:text-orange-400"
                      >

                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#1d1d1d] text-[10px] text-gray-500">
                          {index + 1}
                        </span>

                        {section.title}

                      </a>

                    </li>
                  ))}

                </ul>

              </div>
            )}

            {/* Meta Tiles */}

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#262626] bg-[#111] p-4">

              <div className="rounded-xl bg-[#0b0b0b] px-3 py-5 text-center">

                <Clock size={18} className="mx-auto mb-2 text-orange-500" />

                <p className="text-xs font-bold leading-5">
                  {readText || "—"}
                </p>

                <p className="mt-1 text-[10px] text-gray-600">
                  وقت القراءة
                </p>

              </div>

              <div className="rounded-xl bg-[#0b0b0b] px-3 py-5 text-center">

                <Calendar size={18} className="mx-auto mb-2 text-orange-500" />

                <p className="text-xs font-bold leading-5">
                  {dateShort || "—"}
                </p>

                <p className="mt-1 text-[10px] text-gray-600">
                  تاريخ النشر
                </p>

              </div>

            </div>

            {/* CTA */}

            <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-b from-[#2a1608] to-[#120b06] p-6 text-center">

              <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-orange-500/25 text-orange-500">
                <Mail size={20} />
              </span>

              <h3 className="mb-1 text-sm font-bold">
                لا تفوّت جديدنا
              </h3>

              <p className="mb-5 text-[11px] text-gray-400">
                اشترك للحصول على أحدث المقالات
              </p>

              <Link
                to="/blog"
                className="block rounded-lg bg-orange-500 py-3 text-xs font-bold text-white transition hover:bg-orange-600"
              >
                تصفح المزيد
              </Link>

            </div>

          </aside>

        </div>

        {/* ================= Related Articles ================= */}

        {related.length > 0 && (
          <section className="mt-16 border-t border-[#1f1f1f] pt-12">

            <div className="mb-8 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <IconBox size="h-11 w-11">
                  <Images size={18} />
                </IconBox>

                <div>
                  <h2 className="text-xl font-extrabold">
                    مقالات قد تعجبك
                  </h2>

                  <p className="text-[11px] text-gray-500">
                    استكشف المزيد من المحتوى المميز
                  </p>
                </div>

              </div>

              <Link
                to="/blog"
                className="flex items-center gap-2 text-xs text-orange-500 transition hover:text-orange-400"
              >
                <ArrowLeft size={14} />
                عرض الكل
              </Link>

            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

              {related.map((item) => {
                const relatedAuthor = getAuthor(item);

                return (
                  <Link
                    key={item.id}
                    to={`/blog/${item.id}`}
                    className="group overflow-hidden rounded-2xl border border-[#262626] bg-[#111] transition hover:-translate-y-1 hover:border-orange-500/40"
                  >

                    <div className="relative h-44 overflow-hidden">

                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />

                      <span className="absolute right-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-[10px] font-bold text-white">
                        {item.category}
                      </span>

                    </div>

                    <div className="p-5">

                      <h3 className="mb-4 line-clamp-2 text-sm font-bold leading-6">
                        {item.title}
                      </h3>

                      <div className="flex items-center justify-between text-[11px] text-gray-500">

                        <span className="flex items-center gap-2">

                          <Avatar
                            src={relatedAuthor.avatar}
                            name={relatedAuthor.name}
                            className="h-5 w-5"
                          />

                          {relatedAuthor.name}

                        </span>

                        <span>
                          {formatRead(item.readTime)}
                        </span>

                      </div>

                    </div>

                  </Link>
                );
              })}

            </div>

          </section>
        )}

      </div>
    </main>
  );
}

