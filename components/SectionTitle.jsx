export const SectionTitle = ({ kicker, title, subtitle }) => (
  <div className="mb-10 text-center">
    {kicker ? <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-600">{kicker}</p> : null}
    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
    {subtitle ? <p className="mx-auto mt-3 max-w-2xl text-slate-600">{subtitle}</p> : null}
  </div>
);
