
import { Link } from "react-router-dom";

export default function SectionHead({ tag, title, sub, linkText }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
      <div>
        <span className="inline-block text-orange-500 text-sm font-bold mb-3 bg-[#fd5c00]/10 px-5 py-2 rounded-3xl border border-orange-500">
          {tag}
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white-700 mb-3">
          {title}
        </h2>

        <p className="text-gray-500">
          {sub}
        </p>
      </div>

      <Link
        to="/blog"
        className="text-white  transition bg-[#ff6100] p-3 rounded-md hover:-translate-y-2 "
      >
        {linkText}
      </Link>
    </div>
  );
}
