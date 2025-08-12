import Layout from "../../components/Layout";
import { Container } from "../../components/Container";
import { SectionTitle } from "../../components/SectionTitle";

export default function Templates() {
  const products = [
    { title: "DM Scripts Pack", price: "$19", desc: "12 replies, 3 follow ups, short close." },
    { title: "One page funnel", price: "$29", desc: "A simple layout with blocks that sell." },
    { title: "Pricing calculator", price: "$15", desc: "Know your margin and set a smart price." },
  ];
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <SectionTitle kicker="Products" title="Templates and tools" subtitle="Digital downloads that help you convert faster." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-slate-600">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">{p.price}</span>
                  <a href="#" className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50">View</a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </Layout>
  );
}
