
import { Link } from "react-router-dom";
import { Clock, ArrowLeft } from "lucide-react";

export default function BlogCard({ b }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[#292929] bg-[#151515] hover:border-orange-700 transition duration-300">

      <Link to={`/blog/${b.id}`} className="block overflow-hidden">
        <img
          src={b.image}
          alt={b.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
        />
      </Link>

      <div className="p-6">

        <span className="text-orange-500 text-sm font-bold">
          {b.category}
        </span>

        <Link to={`/blog/${b.id}`}>
          <h3 className="text-xl font-bold text-white mt-3 mb-3 group-hover:text-orange-500 transition">
            {b.title}
          </h3>
        </Link>

        <p className="text-gray-400 text-sm leading-7 line-clamp-3">
          {b.excerpt || b.description}
        </p>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#292929]">

          <span className="flex items-center gap-2 text-gray-500 text-sm">
            <Clock size={16} />
            {b.readTime || "5 دقائق"}
          </span>

          <Link
            to={`/blog/${b.id}`}
            className="flex items-center gap-2 text-orange-500 text-sm font-bold hover:text-orange-400"
          >
            اقرأ المزيد
            <ArrowLeft size={16} />
          </Link>

        </div>
      </div>
    </article>
  );
}
