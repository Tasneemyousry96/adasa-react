


import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Star } from "lucide-react";

export default function FeaturedCard({ b }) {
  return (
        <article className="group grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-3xl border border-[#292929] bg-[#151515] hover:border-orange-700 transition duration-300">
   
      <div className="relative min-h-[260px] md:min-h-[430px] md:col-start-1 md:row-start-1 overflow-hidden">
        <img
          src={b.image}
          alt={b.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        <span className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-lg">
  مميز
  <Star size={15} fill="currentColor" />
</span>
      </div>

      
      <div className="md:col-start-2 md:row-start-1 p-7 md:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-4 mb-6 text-sm">
            <span className="rounded-full border border-orange-900 bg-orange-950/40 px-4 py-1.5 text-orange-500 font-bold">
              {b.category}
            </span>

            <span className="flex items-center gap-2 text-gray-500">
              <Clock size={16} />
              {b.readTime}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-relaxed mb-5">
            {b.title}
          </h3>

          <p className="text-gray-400 leading-8">
            {b.excerpt || b.description}
          </p>
        </div>

        
        <div className="flex items-center justify-between gap-4 mt-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={b.author?.avatar}
                alt={b.author?.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#333]"
              />

              <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-orange-500 border-2 border-[#151515]" />
            </div>

            <div>
              <h4 className="text-white font-bold">
                {b.author?.name}
              </h4>

              <p className="text-gray-500 text-xs mt-1">
                {b.date}
              </p>
            </div>
          </div>

          <Link
            to={`/blog/${b.id}`}
            className="flex items-center gap-2 text-orange-500 font-bold whitespace-nowrap hover:text-orange-400 transition"
          >
            اقرأ المقال
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
