export const PrimaryButton = ({ href = "#", children, onClick }) => (
  <a href={href} onClick={onClick} className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2">{children}</a>
);
export const SecondaryButton = ({ href = "#", children }) => (
  <a href={href} className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-5 py-3 text-slate-700 transition hover:bg-slate-50">{children}</a>
);
