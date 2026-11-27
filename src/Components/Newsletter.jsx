
import { Mail } from "lucide-react";
import { useBlogs } from "../data";

export default function Newsletter() {
  const { blogs } = useBlogs();

  const avatars = blogs
    .filter((blog) => blog.author?.avatar)
    .slice(0, 3);

  return (
    <div dir="rtl" className="bg-[#0b0b0b] text-white">
      <section className="relative overflow-hidden border-t border-[#1f1f1f] px-6 py-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.10),transparent_70%)]" />

        <div className="relative mx-auto max-w-[582px] rounded-3xl border border-[#2a2a2a] bg-[#161616] px-8 py-11 text-center">
          <div className="mx-auto mb-7 flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 ">
            <Mail size={20} className="text-white" />
          </div>

          <h2 className="mb-3 text-3xl font-extrabold text-white">
            اشترك في{" "}
            <span className="bg-gradient-to-l from-orange-400 to-orange-500 bg-clip-text text-transparent">
              نشرتنا الإخبارية
            </span>
          </h2>

          <p className="mb-8 text-sm text-gray-400">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto flex max-w-[360px] items-stretch gap-2 sm:max-w-none sm:px-2"
          >
            <input
              type="email"
              required
              placeholder="أدخل بريدك الإلكتروني"
              className="h-[41px] flex-1 rounded-lg border border-[#2a2a2a] bg-[#0d0d0d] px-4 text-xs text-white placeholder:text-gray-500 focus:border-orange-500 focus:outline-none"
            />

            <button
              type="submit"
              className="h-[41px] whitespace-nowrap rounded-lg bg-gradient-to-l from-orange-600 to-orange-500 px-6 text-xs font-bold text-white transition hover:brightness-110"
            >
              اشترك الآن
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2 space-x-reverse">
                {avatars.map((blog) => (
                  <img
                    key={blog.id}
                    src={blog.author.avatar}
                    alt={blog.author.name}
                    className="h-[26px] w-[26px] rounded-full border-2 border-[#161616] object-cover"
                  />
                ))}
              </div>

              <span>
                انضم لـ <strong className="text-white">+10,000</strong> مصور
              </span>
            </div>

            <span className="text-gray-700">·</span>
            <span>بدون إزعاج</span>
            <span className="text-gray-700">·</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </section>
    </div>
  );
}
