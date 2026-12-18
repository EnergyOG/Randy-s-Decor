import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { EVENT_TYPES, SITE, telLink, whatsappLink } from "../siteConfig";

const emptyForm = {
  fullName: "",
  phone: "",
  eventType: EVENT_TYPES[0],
  eventDate: "",
  location: "",
  guests: "",
  message: "",
};

const inputClass =
  "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200";

// Today's date as YYYY-MM-DD in local time, so past dates can't be picked.
function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function buildMessage(f) {
  return [
    `Hello ${SITE.name}, I'd like to book you for an event.`,
    "",
    `Name: ${f.fullName}`,
    `Phone: ${f.phone}`,
    `Event type: ${f.eventType}`,
    `Event date: ${f.eventDate}`,
    f.location && `Location: ${f.location}`,
    f.guests && `Number of guests: ${f.guests}`,
    f.message && `Details: ${f.message}`,
  ]
    .filter((line) => line !== false && line !== "")
    .join("\n");
}

function BookUs() {
  const [formData, setFormData] = useState(emptyForm);
  const [sentLink, setSentLink] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const link = whatsappLink(buildMessage(formData));
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
    setFormData(emptyForm);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-yellow-100 to-gray-200 pt-28 pb-16 px-4">
      <div className="w-full max-w-xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-700 mb-3 text-center">Book Us</h1>
        <p className="text-center text-gray-600 mb-8">
          Tell us about your event. Your request is sent to us on WhatsApp so we can reply quickly.
        </p>

        {sentLink ? (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <p className="text-lg text-green-700 font-semibold">
              Thank you! Your booking request is ready in WhatsApp — just press send.
            </p>
            <p className="mt-3 text-sm text-gray-600">
              WhatsApp didn’t open?{" "}
              <a href={sentLink} target="_blank" rel="noopener noreferrer" className="text-yellow-700 underline">
                Open it here
              </a>{" "}
              or call us on{" "}
              <a href={telLink} className="text-yellow-700 underline">
                {SITE.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSentLink(null)}
              className="mt-6 text-yellow-700 hover:underline"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-gray-800 font-medium mb-1">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-800 font-medium mb-1">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. 024 123 4567"
                  pattern="[0-9+()\s-]{9,}"
                  title="Please enter a valid phone number"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-gray-800 font-medium mb-1">
                  Event Type *
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="eventDate" className="block text-gray-800 font-medium mb-1">
                  Event Date *
                </label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  min={todayISO()}
                  value={formData.eventDate}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="location" className="block text-gray-800 font-medium mb-1">
                  Venue / Location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. East Legon, Accra"
                />
              </div>
              <div>
                <label htmlFor="guests" className="block text-gray-800 font-medium mb-1">
                  Number of Guests
                </label>
                <input
                  id="guests"
                  name="guests"
                  type="number"
                  min="1"
                  value={formData.guests}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. 150"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-800 font-medium mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className={inputClass}
                placeholder="Colours, theme, services you need (rentals, ushering, planning)..."
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 rounded-lg transition"
            >
              <MessageCircle size={20} />
              Send Booking Request via WhatsApp
            </button>

            <p className="text-center text-sm text-gray-600">
              Prefer to talk?{" "}
              <a href={telLink} className="inline-flex items-center gap-1 text-yellow-700 font-medium hover:underline">
                <Phone size={14} /> Call {SITE.phoneDisplay}
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default BookUs;
