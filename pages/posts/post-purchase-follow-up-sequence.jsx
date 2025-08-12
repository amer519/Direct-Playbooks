import Head from "next/head";
import Layout from "../../components/Layout";
import { Container } from "../../components/Container";
import { PrimaryButton, SecondaryButton } from "../../components/Buttons";

export default function Post() {
  const title = "Post‑Purchase Follow‑Up Sequence that Drives Repeat Orders — Direct Playbooks";
  const desc = "A simple 3‑message sequence that thanks, confirms, and asks for a review or referral—without pressure.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Post‑Purchase Follow‑Up Sequence that Drives Repeat Orders",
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
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Post‑Purchase Follow‑Up Sequence that Drives Repeat Orders</h1>
          <p className="mt-3 max-w-2xl text-slate-600">{desc}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Download the DM Sales Kit (PDF)</PrimaryButton>
            <SecondaryButton href="/guides">More guides</SecondaryButton>
          </div>

          <article className="prose prose-slate mt-8 max-w-none">
            <h2>T+0: Thank you & confirmation</h2>
            <p>Confirm order, share ship window, set expectations.</p>
            <h2>T+3: Photo proof & care tips</h2>
            <p>Send a quick photo before shipping and add a care tip.</p>
            <h2>T+10: Review or referral ask</h2>
            <p>One short question: \"Mind sharing a quick line I can quote?\"</p>
          </article>
        </Container>
      </section>
    </Layout>
  );
}
