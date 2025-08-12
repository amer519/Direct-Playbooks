export const Card = ({ title, hook, href = "#", meta }) => (
  <a href={href} className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-sky-700">{title}</h3>
    <p className="mt-2 text-slate-600">{hook}</p>
    {meta ? <p className="mt-3 text-sm text-slate-500">{meta}</p> : null}
  </a>
);
