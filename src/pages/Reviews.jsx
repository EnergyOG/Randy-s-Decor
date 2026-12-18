import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../component/PageHeader";
import Stars from "../component/Stars";
import { REVIEWS } from "../data/reviews";

function Reviews() {
  const average = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length;

  return (
    <>
      <PageHeader eyebrow="Reviews" title="What our clients say.">
        Words from people who trusted us with their weddings, birthdays and celebrations.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-4 border-b border-slate-200 pb-10">
          <span className="font-serif text-5xl text-navy-900">{average.toFixed(1)}</span>
          <div>
            <Stars rating={average} size={18} />
            <p className="mt-1 text-sm text-slate-500">Average from {REVIEWS.length} reviews</p>
          </div>
        </div>

        <div className="grid gap-x-16 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <figure key={review.name + review.event} className="border-b border-slate-200 py-10">
              <Stars rating={review.rating} />
              <blockquote className="mt-5 font-serif text-xl leading-relaxed text-navy-900">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-medium text-navy-900">{review.name}</span>
                <span className="text-slate-500"> · {review.event}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-sm bg-brand-50 p-10 md:flex-row md:items-center">
          <p className="font-serif text-2xl text-navy-900">Ready to plan yours?</p>
          <Link to="/book-us" className="btn-primary">
            Book a consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Reviews;
