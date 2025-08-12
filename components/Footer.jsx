import { Container } from "./Container";
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Direct Playbooks. All rights reserved.</p>
        <div className="flex items-center gap-6 text-sm">
          <a href="/privacy" className="text-slate-600 hover:text-sky-700">Privacy</a>
          <a href="/terms" className="text-slate-600 hover:text-sky-700">Terms</a>
          <a href="/newsletter" className="text-slate-600 hover:text-sky-700">Newsletter</a>
        </div>
      </Container>
    </footer>
  );
}
