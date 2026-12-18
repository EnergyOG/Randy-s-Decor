import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import img1 from "../assets/pexels-tubarones-11450803.jpg";
import img2 from "../assets/pexels-ywanphoto-57980.jpg";
import img3 from "../assets/max-titov-9VNiKIWDWs0-unsplash.jpg";
import img4 from "../assets/pexels-jdgromov-4717558.jpg";
import img5 from "../assets/vaibhav-nagare-0ci9am-l-Dk-unsplash copy.jpg";
import { GALLERY, CATEGORY_DOT } from "../data/gallery";
import { REVIEWS } from "../data/reviews";
import Stars from "../component/Stars";

const slides = [img1, img2, img3, img4, img5];

const services = [
  { name: "Weddings", category: "Wedding", text: "Ceremony arches, aisles, receptions and head tables." },
  { name: "Birthdays", category: "Birthday", text: "Themed backdrops, balloons and table styling for any age." },
  { name: "Corporate events", category: "Corporate Events", text: "Launches, end-of-year parties and conferences on brand." },
  { name: "Naming ceremonies", category: "Naming Ceremonies", text: "Warm, traditional setups for welcoming a new child." },
  { name: "Private parties", category: "Private Parties", text: "Dinners, stages and canopies for intimate gatherings." },
  { name: "Funerals", category: "Funeral", text: "Respectful floral and seating arrangements." },
];

const avgRating = (REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length).toFixed(1);

const featured = [GALLERY[0], GALLERY[1], GALLERY[2], GALLERY[4]];

function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const review = REVIEWS[0];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-navy-950">
        {slides.map((img, i) => (
          <img
            key={img}
            src={img}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms]"
            style={{ opacity: i === index ? 1 : 0 }}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-navy-950/30" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-40">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Event decor · Accra, Ghana
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl font-normal leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Spaces dressed for the moments that matter.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Weddings, birthdays, corporate events and celebrations, designed and set up by our team since 2021.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/book-us" className="btn-light">
              Book a consultation <ArrowRight size={16} />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              View our work
            </Link>
          </div>

          <div className="mt-16 flex gap-2" aria-hidden="true">
            {slides.map((img, i) => (
              <span
                key={img}
                className={`h-0.5 w-8 transition-colors ${i === index ? "bg-white" : "bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
              Decor for every kind of occasion.
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              We plan, supply and set up everything, from florals and drapery to chairs, tables, tents and ushers.
            </p>
          </div>
          <ul className="grid border-t border-slate-200 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.name} className="border-b border-slate-200 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
                <Link to={`/gallery?category=${encodeURIComponent(s.category)}`} className="group block py-7">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2.5 font-medium text-navy-900">
                      <span className={`h-2 w-2 rounded-full ${CATEGORY_DOT[s.category]}`} />
                      {s.name}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-300 transition-colors group-hover:text-brand-600"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured work */}
      <section className="bg-brand-50/60 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Recent work</p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
                A few of our setups.
              </h2>
            </div>
            <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-navy-900">
              See the full gallery <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {featured.map((item, i) => (
              <Link
                key={item.id}
                to={`/gallery?category=${encodeURIComponent(item.category)}`}
                className={`group block ${i % 2 === 1 ? "lg:mt-10" : ""}`}
              >
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-sm font-medium text-navy-900">{item.title}</p>
                <p className="text-xs text-slate-500">{item.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About + numbers */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">About us</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-navy-900 sm:text-4xl">
              A small team that sweats the details.
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Randy’s Decor started in Lapaz in 2021 as a two-person venture run by Randy and his wife. Today a team of
              seven handles design, rentals, ushering and full event planning.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-navy-900">
              Our story <ArrowRight size={16} />
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-sm border border-slate-200 bg-slate-200">
            {[
              ["2021", "Founded in Lapaz"],
              ["7", "People on the team"],
              ["6", "Types of events"],
              [avgRating, "Average client rating"],
            ].map(([value, label]) => (
              <div key={label} className="bg-white p-8">
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="mt-2 font-serif text-4xl text-navy-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-y border-slate-200">
        <figure className="mx-auto max-w-3xl px-6 py-20 text-center">
          <div className="flex justify-center"><Stars rating={review.rating} /></div>
          <blockquote className="mt-6 font-serif text-2xl leading-snug text-navy-900 sm:text-3xl">
            “{review.quote}”
          </blockquote>
          <figcaption className="mt-6 text-sm text-slate-500">
            <span className="font-medium text-navy-900">{review.name}</span> · {review.event}
          </figcaption>
          <Link to="/reviews" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-navy-900">
            Read more reviews <ArrowRight size={16} />
          </Link>
        </figure>
      </section>

      {/* CTA */}
      <section className="bg-navy-900">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Planning an event?
            </h2>
            <p className="mt-3 text-white/70">Tell us the date and what you have in mind. We’ll get back to you to talk it through.</p>
          </div>
          <Link to="/book-us" className="btn-light">
            Book a consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
