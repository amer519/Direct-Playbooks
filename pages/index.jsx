import Layout from "../components/Layout";
import { Container } from "../components/Container";
import { PrimaryButton, SecondaryButton } from "../components/Buttons";
import { SectionTitle } from "../components/SectionTitle";
import { Card } from "../components/Card";
import { Check } from "../components/Icons";

export default function Home() {
  const submitToNetlify = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!data.has("form-name")) data.append("form-name", "newsletter");
    try {
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      window.location.href = "/thank-you.html";
    } catch (err) {
      alert("Sorry — something went wrong. Please try again.");
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-slate-50">
        <Container className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-600">Sell direct with simple DMs</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Playbooks, scripts, and templates for makers</h1>
            <p className="mt-4 max-w-xl text-slate-600">Learn how to convert Instagram and WhatsApp conversations into orders without a full store. Start with the one hour setup and ready to send replies.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Get the free DM Sales Kit</PrimaryButton>
              <SecondaryButton href="/posts/dm-playbook">Read the 1 hour setup guide</SecondaryButton>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1"><Check className="text-sky-600"/> 2k+ downloads</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1"><Check className="text-sky-600"/> Makers in 20+ niches</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1"><Check className="text-sky-600"/> Mobile first</span>
            </div>
          </div>
          <div className="relative">
            <img src="/hero_dtc_dm_whatsapp.png" alt="DTC playbook hero" className="w-full rounded-3xl border border-slate-200 shadow-lg" />
            <div className="pointer-events-none absolute -inset-2 -z-10 rounded-[2rem] bg-gradient-to-tr from-sky-100 via-transparent to-emerald-100 blur-2xl" />
          </div>
        </Container>
      </section>

      {/* Featured Guides */}
      <section id="guides" className="py-14 md:py-20">
        <Container>
          <SectionTitle kicker="Start here" title="Featured guides" subtitle="Short, practical walkthroughs that you can ship the same day." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card href="/posts/dm-playbook" title="No budget DMs: Instagram + WhatsApp" hook="One hour setup with scripts, checklists, and KPIs." meta="5 min read" />
            <Card href="/guides/stripe-payment-links" title="Stripe Payment Links in 7 minutes" hook="Create a checkout without a full site and take your first order." meta="4 min read" />
            <Card href="/guides/instagram-quick-replies" title="Instagram quick replies pack" hook="Save 12 replies to sell faster without typing." meta="3 min read" />
          </div>
        </Container>
      </section>

      {/* Newsletter / Lead Magnet */}
      <section id="newsletter" className="border-y border-slate-200 bg-white py-14 md:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <img src="/hero_dtc_dm_whatsapp.png" alt="DM Sales Kit preview" className="w-full rounded-2xl border border-slate-200 shadow-sm" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Get the free DM Sales Kit</h3>
            <p className="mt-3 text-slate-600">Twelve ready to send replies, a one page checklist, and a simple funnel map. Instant download.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Download the PDF</PrimaryButton>
              <SecondaryButton href="/DM_Sales_Kit_for_Makers.pdf">See a sample page</SecondaryButton>
            </div>
            <p className="mt-6 text-sm text-slate-500">Prefer email delivery? Join the list and I will send the PDF to your inbox.</p>
            <form name="newsletter" onSubmit={submitToNetlify} className="mt-3 flex max-w-md gap-2">
              <input type="hidden" name="form-name" value="newsletter" />
              <p className="hidden"><label>Don’t fill this out if you’re human: <input name="bot-field" /></label></p>
              <input name="email" type="email" required placeholder="you@example.com" className="w-full flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none ring-sky-300 focus:border-sky-400 focus:ring-2" />
              <button type="submit" className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800">Join</button>
            </form>
          </div>
        </Container>
      </section>

      {/* Templates & Tools */}
      <section id="templates" className="py-14 md:py-20">
        <Container>
          <SectionTitle kicker="Products" title="Templates & Tools" subtitle="Digital downloads that help you convert faster." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* DM Scripts Pack */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"><Check className="text-sky-600" /> Downloadable</div>
              <h3 className="text-xl font-semibold text-slate-900">DM Scripts Pack</h3>
              <p className="mt-2 text-slate-600">12 replies, 3 follow ups, short close.</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">$19</span>
                <SecondaryButton href="/templates/dm-scripts-pack">View</SecondaryButton>
              </div>
            </div>

            {/* One Page Funnel */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"><Check className="text-sky-600" /> Downloadable</div>
              <h3 className="text-xl font-semibold text-slate-900">One page funnel</h3>
              <p className="mt-2 text-slate-600">A simple layout with blocks that sell.</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">$29</span>
                <SecondaryButton href="/templates/one-page-funnel">View</SecondaryButton>
              </div>
            </div>

            {/* Pricing Calculator */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"><Check className="text-sky-600" /> Downloadable</div>
              <h3 className="text-xl font-semibold text-slate-900">Pricing calculator</h3>
              <p className="mt-2 text-slate-600">Know your margin and set a smart price.</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">$15</span>
                <SecondaryButton href="/templates/pricing-calculator">View</SecondaryButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Latest Posts */}
      <section id="latest" className="bg-slate-100/60 py-14 md:py-20">
        <Container>
          <SectionTitle kicker="Fresh" title="Latest posts" />
        </Container>
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card title="WhatsApp catalog vs payment link" hook="Which one is faster to ship your first orders." href="/guides/whatsapp-vs-payment-link" />
            <Card title="Best packaging supplies under $25" hook="Simple tools that make your unboxing feel premium." href="/guides/packaging-under-25" />
            <Card title="Photo setup with an iPhone" hook="Clean shots that convert without buying gear." href="/guides/iphone-photo-setup" />
          </div>
        </Container>
      </section>
    </Layout>
  );
}