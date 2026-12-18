import { Link } from "react-router-dom";
import { SITE, telLink, whatsappLink } from "../siteConfig";

function Footer() {
  return (
    <footer className="bg-navy-950 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl text-white">Randy’s Decor</p>
          <p className="mt-4 max-w-xs leading-relaxed">
            Event decoration, styling and rentals for weddings, birthdays, corporate events and more.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Pages</p>
          <ul className="space-y-2.5">
            {[
              ["About", "/about"],
              ["Gallery", "/gallery"],
              ["Reviews", "/reviews"],
              ["Book us", "/book-us"],
            ].map(([name, path]) => (
              <li key={path}>
                <Link to={path} className="text-slate-300 hover:text-white">{name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Contact</p>
          <ul className="space-y-2.5">
            <li><a href={telLink} className="text-slate-300 hover:text-white">{SITE.phoneDisplay}</a></li>
            <li>
              <a
                href={whatsappLink("Hello Randy's Decor, I'd like to ask about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white"
              >
                WhatsApp
              </a>
            </li>
            <li>{SITE.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
