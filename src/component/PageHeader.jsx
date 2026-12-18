// Plain page heading used at the top of inner pages.
export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="border-b border-slate-200 bg-brand-50/60">
      <div className="mx-auto max-w-6xl px-6 pt-36 pb-14">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-navy-900 sm:text-5xl">
          {title}
        </h1>
        {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{children}</p>}
      </div>
    </header>
  );
}
