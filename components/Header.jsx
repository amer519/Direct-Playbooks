import { useState } from "react";
import { Container } from "./Container";
import { PrimaryButton } from "./Buttons";
import { MenuIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white">D</div>
          <a href="/" className="text-lg font-semibold tracking-tight text-slate-900">Direct Playbooks</a>
        </div>
        <nav className="hidden items-center gap-7 md:flex">
          <a href="/guides" className="text-slate-700 hover:text-sky-700">Guides</a>
          <a href="/templates" className="text-slate-700 hover:text-sky-700">Templates</a>
          <a href="/tools" className="text-slate-700 hover:text-sky-700">Tools</a>
          <a href="/newsletter" className="text-slate-700 hover:text-sky-700">Newsletter</a>
          <a href="/about" className="text-slate-700 hover:text-sky-700">About</a>
          <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Get the DM Kit</PrimaryButton>
        </nav>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <MenuIcon open={open} />
        </button>
      </Container>
      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="py-3">
            <div className="grid gap-2">
              <a href="/guides" className="rounded-lg px-2 py-2 hover:bg-slate-50">Guides</a>
              <a href="/templates" className="rounded-lg px-2 py-2 hover:bg-slate-50">Templates</a>
              <a href="/tools" className="rounded-lg px-2 py-2 hover:bg-slate-50">Tools</a>
              <a href="/newsletter" className="rounded-lg px-2 py-2 hover:bg-slate-50">Newsletter</a>
              <a href="/about" className="rounded-lg px-2 py-2 hover:bg-slate-50">About</a>
              <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Get the DM Kit</PrimaryButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
