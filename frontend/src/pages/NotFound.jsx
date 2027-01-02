import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="flex min-h-screen items-center justify-center bg-[#F1F0E8] px-6 py-16 font-sans text-slate-900">
    <div className="w-full max-w-xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#7896A0]">
        Page not found
      </p>
      <p className="mt-5 text-8xl font-bold tracking-tight text-slate-900 sm:text-9xl">
        404
      </p>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
        This page took a wrong turn.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-base leading-7 text-slate-600">
        The link may be outdated, or the page may have moved. Head back home and
        find your way from there.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#89A8B2] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-colors hover:bg-[#7896A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7896A0]"
      >
        <ArrowLeft aria-hidden="true" size={18} />
        Back to home
      </Link>
    </div>
  </section>
);

export default NotFound;
