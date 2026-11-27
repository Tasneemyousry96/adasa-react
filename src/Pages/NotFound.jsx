
import { Link } from "react-router-dom";
import { Camera, Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="ltr"
      className="min-h-[70vh] flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-500/20 bg-orange-500/10">
          <Camera size={36} className="text-orange-500" />
        </div>

        <h1 className="mb-4 text-8xl font-black text-orange-500">
          404
        </h1>

        <h2 className="mb-4 text-2xl font-bold text-white">
          Oops! Page Not Found
        </h2>

        <p className="mb-8 leading-8 text-gray-400">
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-600"
        >
          <Home size={18} />
          Back to Home
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
}
