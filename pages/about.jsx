import Layout from "../components/Layout";
import { Container } from "../components/Container";

export default function About() {
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <h1 className="text-3xl font-bold text-slate-900">About</h1>
          <p className="mt-3 max-w-2xl text-slate-600">I write short, practical playbooks for makers and small brands. The goal is clear wins in a weekend. No theories, only steps that ship.</p>
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Affiliate disclosure</p>
            <p className="mt-2 text-slate-600">Some links may be affiliate links. If you buy through them, I may earn a small commission at no extra cost to you. I only recommend tools I use or trust.</p>
            <div className="mt-4 h-px bg-slate-200" />
            <p className="mt-4 text-sm text-slate-500">Contact</p>
            <p className="mt-1 text-slate-600">hello@yourbrand.com</p>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
