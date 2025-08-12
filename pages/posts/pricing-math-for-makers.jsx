import Head from "next/head";
import Layout from "../../components/Layout";
import { Container } from "../../components/Container";
import { PrimaryButton, SecondaryButton } from "../../components/Buttons";

export default function Post() {
  const title = "Pricing Math for Makers: A 5‑Step Mini Playbook — Direct Playbooks";
  const desc = "A fast way to price your product so you cover costs, pay yourself, and keep conversion healthy.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Pricing Math for Makers: A 5‑Step Mini Playbook",
    "description": desc,
    "dateModified": "2025-08-12"
  };
  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="article" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>
      <section className="py-14 md:py-20">
        <Container>
          <p className="text-sm text-slate-500">Post</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Pricing Math for Makers: A 5‑Step Mini Playbook</h1>
          <p className="mt-3 max-w-2xl text-slate-600">{desc}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Download the DM Sales Kit (PDF)</PrimaryButton>
            <SecondaryButton href="/guides">More guides</SecondaryButton>
          </div>

          <article className="prose prose-slate mt-8 max-w-none">
            <h2>List your unit costs</h2>
            <ul><li>Materials (per unit)</li><li>Packaging (per unit)</li><li>Shipping supplies (per unit)</li></ul>
            <h2>Add labor</h2>
            <p>Hourly rate × minutes per unit ÷ 60.</p>
            <h2>Add overhead</h2>
            <p>Allocate 10–20% for tools, utilities, and wear.</p>
            <h2>Target margin</h2>
            <p>Price = Cost ÷ (1 − Margin). Example: $18 cost at 60% margin → $45 price.</p>
            <h2>Round and test</h2>
            <p>Pick a clean price point and A/B against another anchor; watch DM close rate.</p>
          </article>
        </Container>
      </section>
    </Layout>
  );
}
