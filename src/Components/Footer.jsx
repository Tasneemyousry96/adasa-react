import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const YoutubeIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

const XIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials = [
  { Icon: YoutubeIcon, href: "#", label: "يوتيوب" },
  { Icon: LinkedinIcon, href: "#", label: "لينكدإن" },
  { Icon: GithubIcon, href: "#", label: "جيت هب" },
  { Icon: XIcon, href: "#", label: "إكس" },
];

const exploreLinks = [
  { label: "الرئيسية", to: "/" },
  { label: "المدونة", to: "/blog" },
  { label: "من نحن", to: "/#about" },
];

const categories = [
  { label: "إضاءة", to: "/blog?category=lighting" },
  { label: "بورتريه", to: "/blog?category=portrait" },
  { label: "مناظر طبيعية", to: "/blog?category=landscape" },
  { label: "تقنيات", to: "/blog?category=techniques" },
];


function ColumnTitle({ children }) {
  return (
    <div dir="rtl" className="mb-6 flex items-center justify-start gap-3">
      <h3 className="text-sm font-bold text-white">{children}</h3>
      <span className="h-[2px] w-6 rounded-full bg-orange-500" />
    </div>
  );
}

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-[#0b0b0b] text-white">
      {/* ================= Footer ================= */}
      <div className="relative border-t border-[#1f1f1f]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(249,115,22,0.06),transparent_65%)]" />

        <div className="relative mx-auto max-w-[1000px] px-6 py-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
            {/* Brand */}
            <div>
              <Link to="/" className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-lg font-extrabold text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                  ع
                </span>
                <span className="text-lg font-extrabold text-white">عدسة</span>
              </Link>

              <p className="max-w-[240px] text-xs leading-6 text-gray-400">
                مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين
                ونصائح عملية لتطوير مهاراتكم.
              </p>

              <div className="mt-5 flex items-center gap-2">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a2a2a] bg-[#161616] text-gray-400 transition hover:border-orange-500 hover:text-orange-500"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Explore */}
            <div>
              <ColumnTitle>استكشف</ColumnTitle>
              <ul className="space-y-3 pr-0 text-xs text-gray-400">
                {exploreLinks.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="transition hover:text-orange-500">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <ColumnTitle>التصنيفات</ColumnTitle>
              <ul className="space-y-3 text-xs text-gray-400">
                {categories.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="transition hover:text-orange-500">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stay informed */}
            <div>
              <ColumnTitle>ابق على اطلاع</ColumnTitle>
              <p className="mb-4 text-xs leading-6 text-gray-400">
                اشترك للحصول على أحدث المقالات والتحديثات
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="أدخل بريدك الإلكتروني"
                  className="h-10 w-full rounded-lg border border-[#2a2a2a] bg-[#161616] px-4 text-xs text-white placeholder:text-gray-600 focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 w-full rounded-full bg-gradient-to-l from-orange-600 to-orange-500 text-xs font-bold text-white transition hover:brightness-110 hover:-translate-y-2"
                >
                  اشترك
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative border-t border-[#1f1f1f]">
          <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-3 px-6 py-5 text-[11px] text-gray-500 sm:flex-row">
            <p className="flex items-center gap-1.5">
              © 2026 عدسة. صنع بكل
              <Heart size={13} className="fill-orange-500 text-orange-500" />
              جميع الحقوق محفوظة.
            </p>

            <div className="flex items-center gap-5">
              <Link to="/privacy" className="transition hover:text-orange-500">
                سياسة الخصوصية
              </Link>
              <Link to="/terms" className="transition hover:text-orange-500">
                شروط الخدمة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}