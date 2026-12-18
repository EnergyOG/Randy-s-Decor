import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import teamPhoto from "../assets/pexels-fauxels-3184398.jpg";
import PageHeader from "../component/PageHeader";
import { CATEGORY_DOT } from "../data/gallery";
import { SITE, telLink } from "../siteConfig";

const events = [
  ["Weddings", "Wedding"],
  ["Birthdays", "Birthday"],
  ["Corporate events", "Corporate Events"],
  ["Naming ceremonies", "Naming Ceremonies"],
  ["Funerals", "Funeral"],
  ["Private parties", "Private Parties"],
];

const extras = [
  "Rental of chairs, tables and tents",
  "Professional ushering",
  "Complete event planning",
  "Interior decor for homes and offices",
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title="Turning ordinary rooms into occasions since 2021.">
        Randy’s Decor is an event decoration company based in Lapaz, Accra.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <img
            src={teamPhoto}
            alt="Team members standing together"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900">Our story</h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Randy’s Decor was founded on 4 July 2021. After finishing graduate school in Business Administration,
              Randy started the company in Lapaz together with his wife.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              What began as a two-person venture is now a team of close to seven people who design, deliver and set up
              decor for clients across Ghana.
            </p>
            <h2 className="mt-12 font-serif text-3xl font-medium tracking-tight text-navy-900">Our mission</h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              To bring your vision to life with style, creativity and professionalism. Whether it’s an intimate gathering
              or a grand celebration, we focus on getting every detail right.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-brand-50/60">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="eyebrow">Events we decorate</p>
            <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {events.map(([name, category]) => (
                <li key={name}>
                  <Link
                    to={`/gallery?category=${encodeURIComponent(category)}`}
                    className="group flex items-center justify-between py-4 text-navy-900"
                  >
                    <span className="flex items-center gap-3">
                      <span className={`h-2 w-2 rounded-full ${CATEGORY_DOT[category]}`} />
                      {name}
                    </span>
                    <ArrowRight size={16} className="text-slate-300 group-hover:text-brand-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Also available</p>
            <ul className="mt-6 space-y-4">
              {extras.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <Check size={18} className="mt-0.5 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-slate-200 pt-12 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-navy-900">Let’s talk about your event.</h2>
            <p className="mt-3 text-slate-600">
              Call us on{" "}
              <a href={telLink} className="font-medium text-brand-600 hover:text-navy-900">
                {SITE.phoneDisplay}
              </a>{" "}
              or send a booking request.
            </p>
          </div>
          <Link to="/book-us" className="btn-primary">
            Book a consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
