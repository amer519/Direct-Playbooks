import Head from "next/head";
import Layout from "../../components/Layout";
import { Container } from "../../components/Container";

// NOTE: Keep this object JSON-serializable (strings, numbers, arrays)
const CONTENT = {
  "stripe-payment-links": {
    title: "Stripe Payment Links in 7 minutes",
    intro: "Create a checkout without a full store and take your first order. This guide walks you through the simple steps.",
    listType: "ol",
    items: [
      "Open Stripe and create a Payment Link for your product.",
      "Set price and add a short description.",
      "Copy the link and paste it in your bio and DMs.",
      "Test the link using a small test amount before sharing."
    ],
    seoTitle: "Stripe Payment Links in 7 Minutes — Direct Playbooks",
    seoDescription: "Fast tutorial to create a Stripe Payment Link and start taking orders without a full ecommerce site.",
    readingTime: "4 min read",
    lastUpdated: "2025-08-12"
  },
  "instagram-quick-replies": {
    title: "Instagram quick replies pack",
    intro: "Save replies to sell faster. Use short, clear lines without pressure. Lead with the price and ship window.",
    listType: "ul",
    items: [
      "Interest: The wallet is $39. Ships in 3 to 5 days. Want me to save one?",
      "Qualification: Which color and where are we shipping to?",
      "Close: Here is the checkout link. After payment, fill your address form."
    ],
    seoTitle: "Instagram Quick Replies for Sales — Copy & Paste Pack",
    seoDescription: "Twelve quick replies that help you respond faster and convert more DMs into paid orders.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12"
  },
  "whatsapp-vs-payment-link": {
    title: "WhatsApp catalog vs payment link",
    intro: "Both work. Payment links tend to be faster to ship your first orders. Catalog helps once you have multiple products.",
    listType: "ul",
    items: [
      "Use a Payment Link to validate your first product.",
      "Switch to Catalog when you have 4+ products.",
      "Keep the DM scripts simple and clear."
    ],
    seoTitle: "WhatsApp Catalog vs Payment Link — Which Converts Faster?",
    seoDescription: "When to use WhatsApp product catalogs vs. simple payment links for your first direct sales.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12"
  },
  "packaging-under-25": {
    title: "Packaging supplies under $25",
    intro: "Affordable tools for a premium unboxing. Keep it simple and repeatable.",
    listType: "ul",
    items: [
      "Kraft mailers and tissue paper",
      "Thank you card with a handwritten note",
      "Simple sticker with your brand"
    ],
    seoTitle: "Best Packaging Supplies Under $25 — Upgrade Your Unboxing",
    seoDescription: "Low-cost packaging ideas that make your orders feel premium without raising costs.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12"
  },
  "iphone-photo-setup": {
    title: "Photo setup with an iPhone",
    intro: "Clean shots that convert without buying gear. Use a window, plain background, and a phone stand.",
    listType: "ul",
    items: [
      "Shoot near a window in the morning",
      "Use a white foam board as reflector",
      "Crop and straighten before posting"
    ],
    seoTitle: "iPhone Product Photo Setup — Clean Shots with No Gear",
    seoDescription: "A simple natural-light setup to get conversion-friendly product photos using just an iPhone.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12"
  },
  "link-in-bio-checkout": {
    title: "Link‑in‑bio checkout in 10 minutes",
    intro: "Create a simple link hub with your payment link, order form, and FAQ—no store needed.",
    listType: "ol",
    items: [
      "Create a Payment Link for your hero product.",
      "Create a short Google Form for address & notes.",
      "Build a one‑screen link‑in‑bio (use any free tool).",
      "Add your DM scripts and a proof highlight."
    ],
    seoTitle: "Link‑in‑Bio Checkout in 10 Minutes — No Store Needed",
    seoDescription: "Build a simple link hub that routes DMs to a checkout, order form, and FAQ.",
    readingTime: "4 min read",
    lastUpdated: "2025-08-12"
  },
  "whatsapp-broadcast-setup": {
    title: "WhatsApp broadcast list setup",
    intro: "Send updates to buyers without a group. Keep it personal and low‑friction.",
    listType: "ol",
    items: [
      "Create a broadcast list with your buyer segment.",
      "Write a short welcome note and set expectations.",
      "Share one launch update per week with a payment link.",
      "Ask for a reply if they want to opt out—respect it."
    ],
    seoTitle: "How to Set Up WhatsApp Broadcast Lists for Sales",
    seoDescription: "Use broadcast lists to share launches and updates privately and drive repeat orders.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12"
  },
  "instagram-highlights-faq": {
    title: "Instagram Highlights FAQ",
    intro: "Answer how to order, ship windows, returns, and care. Pin it for fewer DMs to answer.",
    listType: "ul",
    items: [
      "How to order with a payment link",
      "When orders ship and how to track",
      "Care, returns, and custom options"
    ],
    seoTitle: "Instagram Highlights FAQ — Reduce Repetitive DMs",
    seoDescription: "A fast template for FAQ highlights that answer ordering, shipping, and returns questions.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12"
  }
};

export async function getStaticPaths() {
  const paths = Object.keys(CONTENT).map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const data = CONTENT[params.slug] || null;
  if (!data) return { notFound: true };
  return { props: { data, slug: params.slug } };
}

export default function GuidePage({ data, slug }) {
  const title = data.seoTitle || data.title;
  const desc = data.seoDescription || data.intro;
  const url = `/guides/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": data.title,
    "description": desc,
    "dateModified": data.lastUpdated,
    "wordCount": String((data.items || []).join(" ").split(" ").length)
  };

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>
      <section className="py-14 md:py-20">
        <Container>
          <p className="text-sm text-slate-500">{data.readingTime}</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">{data.title}</h1>
          <p className="mt-3 max-w-2xl text-slate-600">{data.intro}</p>
          {data.listType === "ol" ? (
            <ol className="prose prose-slate mt-6 max-w-none">
              {data.items.map((it, i) => <li key={i}>{it}</li>)}
            </ol>
          ) : (
            <ul className="prose prose-slate mt-6 max-w-none">
              {data.items.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          )}
          <p className="mt-8 text-sm text-slate-500">Last updated: {data.lastUpdated}</p>
        </Container>
      </section>
    </Layout>
  );
}
