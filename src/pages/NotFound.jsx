import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-6 pt-32 pb-20">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-navy-900 sm:text-5xl">
        This page doesn’t exist.
      </h1>
      <p className="mt-4 text-slate-600">The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn-primary mt-10">Back to home</Link>
    </section>
  );
}

export default NotFound;
