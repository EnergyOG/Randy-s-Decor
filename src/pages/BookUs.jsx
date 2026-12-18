import { useState } from "react";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import PageHeader from "../component/PageHeader";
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

const inputClass = "field";
const labelClass = "mb-1.5 block text-sm font-medium text-navy-900";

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
    <>
      <PageHeader eyebrow="Book us" title="Tell us about your event.">
        Fill in the form and it opens WhatsApp with your request written out, ready to send to us.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-16 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-10 text-sm">
          <div>
            <p className="eyebrow">How it works</p>
            <ol className="mt-5 space-y-5">
              {[
                ["Send your request", "Share the date, venue and what you have in mind."],
                ["We talk it through", "We call or message you to discuss ideas and a quote."],
                ["We set up", "Our team delivers and sets up everything on the day."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="font-serif text-lg text-brand-600">{i + 1}</span>
                  <div>
                    <p className="font-medium text-navy-900">{title}</p>
                    <p className="mt-1 leading-relaxed text-slate-500">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="border-t border-slate-200 pt-8">
            <p className="eyebrow">Prefer to talk?</p>
            <a href={telLink} className="mt-4 flex items-center gap-3 font-medium text-navy-900 hover:text-brand-600">
              <Phone size={16} className="text-brand-600" /> {SITE.phoneDisplay}
            </a>
            <p className="mt-3 flex items-center gap-3 text-slate-600">
              <MapPin size={16} className="text-brand-600" /> {SITE.location}
            </p>
          </div>
        </aside>

        <div>
          {sentLink ? (
            <div className="rounded-sm border border-slate-200 p-10">
              <p className="font-serif text-2xl text-navy-900">Thank you.</p>
              <p className="mt-3 leading-relaxed text-slate-600">
                Your booking request is ready in WhatsApp. Just press send and we’ll get back to you.
              </p>
              <p className="mt-4 text-sm text-slate-500">
                WhatsApp didn’t open?{" "}
                <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 underline">
                  Open it here
                </a>{" "}
                or call{" "}
                <a href={telLink} className="font-medium text-brand-600 underline">
                  {SITE.phoneDisplay}
                </a>
                .
              </p>
              <button type="button" onClick={() => setSentLink(null)} className="btn-secondary mt-8">
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className={labelClass}>
                  Full name *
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
                <label htmlFor="phone" className={labelClass}>
                  Phone number *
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
              <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="eventType" className={labelClass}>
                  Event type *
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
                <label htmlFor="eventDate" className={labelClass}>
                  Event date *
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
              <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="location" className={labelClass}>
                  Venue or location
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
                <label htmlFor="guests" className={labelClass}>
                  Number of guests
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
                <label htmlFor="message" className={labelClass}>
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
              <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">Fields marked * are required.</p>
                <button type="submit" className="btn-primary">
                  <MessageCircle size={18} />
                  Send request on WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export default BookUs;
