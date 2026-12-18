import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { SITE, telLink } from "../siteConfig";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Reviews", path: "/reviews" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the mobile menu when the page changes.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMobileOpen(false);
  }

  // On the home page the bar sits transparently over the photo until you scroll.
  const overHero = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      overHero
        ? isActive ? "text-white" : "text-white/75 hover:text-white"
        : isActive ? "text-brand-600" : "text-slate-600 hover:text-navy-900"
    }`;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero ? "bg-transparent" : "border-b border-slate-200 bg-white"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className={`font-serif text-2xl font-medium tracking-tight ${overHero ? "text-white" : "text-navy-900"}`}
        >
          Randy’s Decor
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} end={link.path === "/"} className={linkClass}>
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={telLink}
            className={`hidden items-center gap-2 text-sm font-medium lg:flex ${
              overHero ? "text-white/85 hover:text-white" : "text-slate-600 hover:text-navy-900"
            }`}
          >
            <Phone size={15} /> {SITE.phoneDisplay}
          </a>
          <Link
            to="/book-us"
            className={`hidden rounded-md px-4 py-2 text-sm font-semibold transition-colors md:inline-flex ${
              overHero ? "bg-white text-navy-900 hover:bg-brand-50" : "bg-navy-900 text-white hover:bg-brand-600"
            }`}
          >
            Book us
          </Link>
          <button
            className={`rounded-md p-2 md:hidden ${overHero ? "text-white" : "text-navy-900"}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 pb-6 md:hidden">
          <div className="flex flex-col divide-y divide-slate-100">
            {[...navLinks, { name: "Book us", path: "/book-us" }].map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `py-4 text-base font-medium ${isActive ? "text-brand-600" : "text-navy-900"}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <a href={telLink} className="flex items-center gap-2 py-4 text-base text-slate-600">
              <Phone size={16} /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
