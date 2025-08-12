import Head from "next/head";
import Layout from "../../components/Layout";
import { Container } from "../../components/Container";
import { PrimaryButton, SecondaryButton } from "../../components/Buttons";

export default function DMPlaybook() {
  const title = "The No Budget Playbook to Sell Handmade via Instagram DMs and WhatsApp — Direct Playbooks";
  const desc = "Step-by-step setup with scripts, checklists, KPIs, and a one-hour plan to take your first orders via DMs.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "The No Budget Playbook to Sell Handmade via Instagram DMs and WhatsApp",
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
          <h1 className="mt-1 text-3xl font-bold text-slate-900">The No Budget Playbook to Sell Handmade via Instagram DMs and WhatsApp</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Step by step with scripts, checklists, KPIs, and a one hour setup. Start today with simple links and ready to send replies.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <PrimaryButton href="/DM_Sales_Kit_for_Makers.pdf">Download the DM Sales Kit (PDF)</PrimaryButton>
            <SecondaryButton href="/templates">See templates</SecondaryButton>
          </div>

          <article className="prose prose-slate mt-8 max-w-none">
            <h2>Quick start in about one hour</h2>
            <ol>
              <li>Define one hero offer. One product, a few variants, clear price.</li>
              <li>Capture proof. Six clean photos and one short video in natural light.</li>
              <li>Create a checkout link. Stripe Payment Links or PayPal works.</li>
              <li>Make a simple order form. Google Forms with auto reply.</li>
              <li>Optimize your Instagram bio. Value prop, proof, action.</li>
              <li>Add your links. Payment link first, order form as backup.</li>
              <li>Save the scripts as quick replies.</li>
              <li>Post one product reel and three stories.</li>
              <li>Pin a FAQ highlight. Shipping, returns, how to order.</li>
              <li>Start one to one selling with the Interest script.</li>
            </ol>

            <h2>Scripts</h2>
            <p><strong>Interest</strong><br/>“Thanks for reaching out. The wallet is $39. Colors: black, tan, olive. Ships in 3 to 5 days from NJ. Want me to save one for you?”</p>
            <p><strong>Qualification</strong><br/>“Which color do you like and where are we shipping to? I can confirm delivery time.”</p>
            <p><strong>Close</strong><br/>“Got it. Here is the checkout link: [your link]. After payment, please fill your address here: [Google Form]. I will send a photo before shipping.”</p>
            <p><strong>Social proof</strong><br/>“Here is a quick review from last week: ‘Perfect gift, quality is great.’ I will pack yours the same way.”</p>
            <p><strong>Bump</strong><br/>“Still want me to hold the tan wallet for you? I can ship Friday if you check out today.”</p>
            <p><strong>Upsell</strong><br/>“If you like minimal setups, this matching key fob is plus $9. Want to add it?”</p>
            <p><strong>Post purchase</strong><br/>“Thank you, payment came through. I will finish your wallet today. I will DM a photo before I ship.”</p>

            <h2>Benchmarks and KPIs</h2>
            <table>
              <thead><tr><th>Stage</th><th>KPI</th><th>Target</th></tr></thead>
              <tbody>
                <tr><td>Reel reach</td><td>Views</td><td>1k+</td></tr>
                <tr><td>DM response</td><td>Reply rate</td><td>20–40%</td></tr>
                <tr><td>Close rate</td><td>DM to paid</td><td>10–20%</td></tr>
                <tr><td>AOV</td><td>$</td><td>$39–$55</td></tr>
                <tr><td>Ship time</td><td>Days</td><td>3–5</td></tr>
              </tbody>
            </table>

            <h2>Your checklist</h2>
            <ul>
              <li>One product. Three colors.</li>
              <li>Six photos. One video.</li>
              <li>Payment link created.</li>
              <li>Order form created.</li>
              <li>Bio optimized with link.</li>
              <li>Saved quick replies added.</li>
              <li>One reel and three stories live.</li>
              <li>DM every comment within five minutes.</li>
              <li>Photo proof before shipping.</li>
              <li>Thank you message and referral ask after delivery.</li>
            </ul>
          </article>
        </Container>
      </section>
    </Layout>
  );
}
