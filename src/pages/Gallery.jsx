import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import PageHeader from "../component/PageHeader";
import { CATEGORIES, CATEGORY_DOT, GALLERY } from "../data/gallery";

function Gallery() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("category");
  const activeCategory = CATEGORIES.includes(requested) ? requested : "All";

  const items = activeCategory === "All" ? GALLERY : GALLERY.filter((i) => i.category === activeCategory);

  // Index into items of the photo open in the viewer, or null.
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  const selectCategory = (category) => {
    setOpenIndex(null);
    setParams(category === "All" ? {} : { category }, { replace: true });
  };

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const openItem = openIndex === null ? null : items[openIndex];

  return (
    <>
      <PageHeader eyebrow="Gallery" title="Our work.">
        A selection of setups from weddings, birthdays, corporate events and more. Select a photo to see it full size.
      </PageHeader>

      <div className="sticky top-18 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-7 overflow-x-auto px-6 [scrollbar-width:none]">
          {["All", ...CATEGORIES].map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => selectCategory(category)}
                aria-pressed={active}
                className={`flex shrink-0 items-center gap-2 border-b-2 py-4 text-sm font-medium transition-colors ${
                  active ? "border-brand-600 text-navy-900" : "border-transparent text-slate-500 hover:text-navy-900"
                }`}
              >
                {category !== "All" && <span className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[category]}`} />}
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="mb-6 text-sm text-slate-500">
          {items.length} {items.length === 1 ? "photo" : "photos"}
        </p>
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setOpenIndex(idx)}
              aria-label={`View ${item.title}`}
              className="group mb-8 block w-full break-inside-avoid text-left focus:outline-none"
            >
              <div className="overflow-hidden rounded-sm bg-slate-100 group-focus-visible:ring-2 group-focus-visible:ring-brand-600 group-focus-visible:ring-offset-2">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-navy-900">{item.title}</span>
                <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                  <span className={`h-1.5 w-1.5 rounded-full ${CATEGORY_DOT[item.category]}`} />
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {openItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openItem.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 p-2 text-white/70 hover:text-white"
          >
            <X size={28} />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label="Previous photo"
                className="absolute left-2 p-2 text-white/70 hover:text-white sm:left-6"
              >
                <ChevronLeft size={36} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label="Next photo"
                className="absolute right-2 p-2 text-white/70 hover:text-white sm:right-6"
              >
                <ChevronRight size={36} strokeWidth={1.5} />
              </button>
            </>
          )}
          <figure className="flex max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={openItem.image} alt={openItem.title} className="max-h-[80vh] w-auto object-contain" />
            <figcaption className="mt-4 text-sm text-white/80">
              {openItem.title} <span className="text-white/40">· {openIndex + 1} of {items.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

export default Gallery;
