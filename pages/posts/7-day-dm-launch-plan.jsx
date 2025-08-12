import Head from "next/head";
import Layout from "../../components/Layout";
import { Container } from "../../components/Container";
import { PrimaryButton, SecondaryButton } from "../../components/Buttons";

export default function Post() {
  const title = "7‑Day DM Launch Plan for Your First Product — Direct Playbooks";
  const desc = "A one-week checklist to launch your first product using reels, stories, and DMs with a payment link.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "7‑Day DM Launch Plan for Your First Product",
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
          <h1 className="mt-1 text-3xl font-bold text-slate-900">7‑Day DM Launch Plan for Your First Product</h1>
          <p className="mt-3 max-w-2xl text-slate-600">{desc}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Download the DM Sales Kit (PDF)</PrimaryButton>
            <SecondaryButton href="/guides">More guides</SecondaryButton>
          </div>

          <article className="prose prose-slate mt-8 max-w-none">
            <h2>Day 1–2: Offer and proof</h2>
            <p>Define one hero offer. Capture 6 photos and a 10–15s video.</p>
            <h2>Day 3: Checkout and form</h2>
            <p>Create a Payment Link; set up a short address form as backup.</p>
            <h2>Day 4: Bio and highlights</h2>
            <p>Value prop, proof, and a pinned FAQ highlight.</p>
            <h2>Day 5: Reel + stories</h2>
            <p>Post one product reel and three stories; pin the reel.</p>
            <h2>Day 6: DM outreach</h2>
            <p>Reply to every comment and story reaction with the Interest script.</p>
            <h2>Day 7: Close + scarcity</h2>
            <p>Share shipping date and limited quantity. Send payment link in DMs.</p>
          </article>
        </Container>
      </section>
    </Layout>
  );
}
