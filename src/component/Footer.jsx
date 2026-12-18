import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { SITE, telLink, whatsappLink } from "../siteConfig";

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 text-sm">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-semibold text-white">
            <span className="text-yellow-400">Randy’s</span> Decor
          </p>
          <p className="mt-3 text-gray-400">
            Event decoration and styling for weddings, birthdays, corporate events and more.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold text-white mb-3">Explore</p>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
            <li><Link to="/gallery" className="hover:text-yellow-400">Gallery</Link></li>
            <li><Link to="/reviews" className="hover:text-yellow-400">Reviews</Link></li>
            <li><Link to="/book-us" className="hover:text-yellow-400">Book Us</Link></li>
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-white mb-3">Contact Us</p>
          <ul className="space-y-2">
            <li>
              <a href={telLink} className="inline-flex items-center gap-2 hover:text-yellow-400">
                <Phone size={16} /> {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello Randy's Decor, I'd like to ask about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-yellow-400"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin size={16} /> {SITE.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-gray-500">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
