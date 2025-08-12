import Layout from "../../components/Layout";
import { Container } from "../../components/Container";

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
    ]
  },
  "instagram-quick-replies": {
    title: "Instagram quick replies pack",
    intro: "Save replies to sell faster. Use short, clear lines without pressure. Lead with the price and ship window.",
    listType: "ul",
    items: [
      "Interest: The wallet is $39. Ships in 3 to 5 days. Want me to save one?",
      "Qualification: Which color and where are we shipping to?",
      "Close: Here is the checkout link. After payment, fill your address form."
    ]
  },
  "whatsapp-vs-payment-link": {
    title: "WhatsApp catalog vs payment link",
    intro: "Both work. Payment links tend to be faster to ship your first orders. Catalog helps once you have multiple products.",
    listType: "ul",
    items: [
      "Use a Payment Link to validate your first product.",
      "Switch to Catalog when you have 4+ products.",
      "Keep the DM scripts simple and clear."
    ]
  },
  "packaging-under-25": {
    title: "Packaging supplies under $25",
    intro: "Affordable tools for a premium unboxing. Keep it simple and repeatable.",
    listType: "ul",
    items: [
      "Kraft mailers and tissue paper",
      "Thank you card with a handwritten note",
      "Simple sticker with your brand"
    ]
  },
  "iphone-photo-setup": {
    title: "Photo setup with an iPhone",
    intro: "Clean shots that convert without buying gear. Use a window, plain background, and a phone stand.",
    listType: "ul",
    items: [
      "Shoot near a window in the morning",
      "Use a white foam board as reflector",
      "Crop and straighten before posting"
    ]
  }
};

export async function getStaticPaths() {
  const paths = Object.keys(CONTENT).map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const data = CONTENT[params.slug] || null;
  if (!data) return { notFound: true };
  return { props: { data } };
}

export default function GuidePage({ data }) {
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <h1 className="text-3xl font-bold text-slate-900">{data.title}</h1>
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
        </Container>
      </section>
    </Layout>
  );
}
