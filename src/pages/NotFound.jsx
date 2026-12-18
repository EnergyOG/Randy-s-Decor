import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-24 bg-gradient-to-br from-yellow-50 via-yellow-100 to-gray-200">
      <p className="text-6xl font-extrabold text-yellow-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 text-gray-600">The page you’re looking for doesn’t exist.</p>
      <Link
        to="/"
        className="mt-8 px-6 py-3 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold transition"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
