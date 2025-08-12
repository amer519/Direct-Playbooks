import Head from "next/head";
import Layout from "../../components/Layout";
import { Container } from "../../components/Container";

/**
 * Guides content (rich, link-enabled, still JSON-serializable).
 * We keep everything as strings so getStaticProps can serialize it.
 * Rendering: if `sections` exists we render semantic sections with innerHTML.
 * Fallback: `items` + `listType` continue to work for older entries.
 */
const CONTENT = {
  "stripe-payment-links": {
    title: "Stripe Payment Links in 7 minutes",
    intro: "Create a checkout without a full store and take your first order. This step-by-step shows the fastest path, plus pitfalls to avoid.",
    seoTitle: "Stripe Payment Links in 7 Minutes — Direct Playbooks",
    seoDescription: "Fast tutorial to create a Stripe Payment Link and start taking orders without a full ecommerce site.",
    readingTime: "5 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "What you need",
        html: `<ul>
          <li>A Stripe account (<a href="https://dashboard.stripe.com/register" target="_blank" rel="noopener">sign up</a>)</li>
          <li>One product name, price, and a square product photo</li>
          <li>Your email for order notifications</li>
        </ul>`
      },
      {
        heading: "Create the link (dashboard)",
        html: `<ol>
          <li>Open <a href="https://dashboard.stripe.com/payment-links" target="_blank" rel="noopener">Payment Links</a> → <strong>Create</strong>.</li>
          <li>Add a new product (name, price, description, image).</li>
          <li>Enable <em>Collect customer address</em> if you need shipping.</li>
          <li>(Optional) Toggle <em>Promotions</em> for a simple launch coupon.</li>
          <li>Click <strong>Create link</strong> → copy the URL.</li>
        </ol>
        <p>Share this link in your Instagram bio, DMs, WhatsApp, and stories. Pin one post that mentions “Order via the link in bio.”</p>`
      },
      {
        heading: "Best practices",
        html: `<ul>
          <li><strong>One product per link</strong> to keep decisions simple.</li>
          <li><strong>Proof first</strong>: add one clean photo and a short benefit line.</li>
          <li><strong>Backup order form</strong>: include a Google Form in your bio for edge cases.</li>
        </ul>`
      },
      {
        heading: "Common pitfalls",
        html: `<ul>
          <li>Forgetting shipping: enable address collection or add shipping as a separate line item/price.</li>
          <li>Too many options: keep 2–3 variants max (e.g., color).</li>
          <li>No test order: always submit one $1 test in <em>Test mode</em> first.</li>
        </ul>`
      },
      {
        heading: "Resources",
        html: `<p><a href="https://stripe.com/payments/payment-links" target="_blank" rel="noopener">Stripe Payment Links overview</a> · <a href="https://support.google.com/docs/answer/6281888" target="_blank" rel="noopener">Google Forms</a></p>`
      }
    ]
  },

  "instagram-quick-replies": {
    title: "Instagram quick replies pack",
    intro: "Save replies to sell faster. Use short, clear lines without pressure. Lead with the price and ship window.",
    seoTitle: "Instagram Quick Replies for Sales — Copy & Paste Pack",
    seoDescription: "Twelve quick replies that help you respond faster and convert more DMs into paid orders.",
    readingTime: "4 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "How to create quick replies",
        html: `<ol>
          <li>Instagram app → <strong>Inbox</strong> → open any chat.</li>
          <li>Tap the <strong>+</strong> or quick reply icon → <strong>New quick reply</strong>.</li>
          <li>Add a short shortcut (e.g., <code>price</code>) and paste the text.</li>
        </ol>
        <p>Official help: <a href="https://help.instagram.com/" target="_blank" rel="noopener">Instagram Help Center</a>.</p>`
      },
      {
        heading: "Copy‑paste pack (edit to fit)",
        html: `<ul>
          <li><strong>Interest</strong> — “The wallet is $39. Ships in 3–5 days from NJ. Want me to save one for you?”</li>
          <li><strong>Qualification</strong> — “Which color do you like and where are we shipping to?”</li>
          <li><strong>Close</strong> — “Here’s checkout: <em>[your payment link]</em>. After payment, fill your address: <em>[Google Form]</em>.”</li>
          <li><strong>Bump</strong> — “Want me to hold the tan one for you? I can ship Friday if you check out today.”</li>
          <li><strong>Post‑purchase</strong> — “Thanks! I’ll DM a photo before I ship.”</li>
        </ul>`
      },
      {
        heading: "Tips that improve conversions",
        html: `<ul>
          <li>Lead with price + ship window to reduce back‑and‑forth.</li>
          <li>Use one emoji max. Keep lines under 100 characters.</li>
          <li>Answer within five minutes of a comment or DM for a lift in closes.</li>
        </ul>`
      }
    ]
  },

  "whatsapp-vs-payment-link": {
    title: "WhatsApp catalog vs payment link",
    intro: "Both work. Payment links ship faster for a single product; a Catalog helps once you have multiple SKUs.",
    seoTitle: "WhatsApp Catalog vs Payment Link — Which Converts Faster?",
    seoDescription: "When to use WhatsApp product catalogs vs. simple payment links for your first direct sales.",
    readingTime: "4 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "Quick comparison",
        html: `<table>
          <thead><tr><th>Use when…</th><th>Payment link</th><th>WhatsApp catalog</th></tr></thead>
          <tbody>
            <tr><td>Products</td><td>1–3 SKUs</td><td>4+ SKUs</td></tr>
            <tr><td>Speed to launch</td><td>Minutes</td><td>Hours</td></tr>
            <tr><td>Decision friction</td><td>Lowest</td><td>Medium</td></tr>
            <tr><td>Checkout</td><td>Hosted by Stripe/PayPal</td><td>Chat → external payment</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "Set up a WhatsApp Catalog",
        html: `<ol>
          <li>Use <a href="https://www.whatsapp.com/business/" target="_blank" rel="noopener">WhatsApp Business</a>.</li>
          <li>Go to <strong>Catalog</strong> → add item (name, price, image).</li>
          <li>Share items in chat or via a short link.</li>
        </ol>
        <p>Official guide: <a href="https://faq.whatsapp.com/813483653486496" target="_blank" rel="noopener">Create and manage catalogs</a>.</p>`
      },
      {
        heading: "Recommendation",
        html: `<p>Start with a payment link to validate one hero offer. Add a catalog when you expand to multiple SKUs and want discovery inside WhatsApp.</p>`
      }
    ]
  },

  "packaging-under-25": {
    title: "Packaging supplies under $25",
    intro: "Affordable tools for a premium unboxing. Keep it simple, repeatable, and light for shipping.",
    seoTitle: "Best Packaging Supplies Under $25 — Upgrade Your Unboxing",
    seoDescription: "Low-cost packaging ideas that make your orders feel premium without raising costs.",
    readingTime: "5 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "Essentials that look premium",
        html: `<ul>
          <li><strong>Kraft mailers</strong> — size to fit your product to avoid void fill. Source: <a href="https://www.uline.com/BL_2051/Kraft-Bubble-Mailers" target="_blank" rel="noopener">ULINE</a> or <a href="https://www.amazon.com/" target="_blank" rel="noopener">Amazon</a>.</li>
          <li><strong>White tissue paper</strong> — a single sheet elevates presentation. Search “acid‑free tissue 15×20”.</li>
          <li><strong>Brand sticker</strong> — print a 2” round with your logo. Source: <a href="https://www.onlinelabels.com/" target="_blank" rel="noopener">OnlineLabels</a> or <a href="https://www.stickermule.com/uses/roll-labels" target="_blank" rel="noopener">Sticker Mule</a>.</li>
          <li><strong>Thank‑you card</strong> — 3×5 cards with a handwritten line. Bulk blanks on <a href="https://www.amazon.com/" target="_blank" rel="noopener">Amazon</a>.</li>
        </ul>`
      },
      {
        heading: "Keep shipping costs down",
        html: `<ul>
          <li>Stay under 16 oz for USPS First‑Class (cheapest for small items).</li>
          <li>Use <a href="https://www.pirateship.com/" target="_blank" rel="noopener">Pirate Ship</a> for discounted labels.</li>
          <li>Right‑size mailers to avoid paying for dimensional weight.</li>
        </ul>`
      },
      {
        heading: "Simple insert copy (steal this)",
        html: `<p><em>“Thanks for supporting a small shop! Scan to see how we make it + care tips:”</em> → link to a short Reel and your FAQ.</p>`
      }
    ]
  },

  "iphone-photo-setup": {
    title: "Photo setup with an iPhone",
    intro: "Clean, conversion‑friendly shots using window light and a simple background—no extra gear.",
    seoTitle: "iPhone Product Photo Setup — Clean Shots with No Gear",
    seoDescription: "A simple natural-light setup to get conversion-friendly product photos using just an iPhone.",
    readingTime: "5 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "Setup (5 minutes)",
        html: `<ol>
          <li>Find a window with bright, indirect light (morning or late afternoon).</li>
          <li>Place product on a plain surface; use white foam board opposite the window to bounce light.</li>
          <li>Turn off overhead lights to avoid color cast.</li>
        </ol>`
      },
      {
        heading: "Shoot checklist",
        html: `<ul>
          <li>Use the grid; keep lines straight.</li>
          <li>Tap to focus; slide up for slight exposure bump.</li>
          <li>Capture 3 angles + a detail shot + in‑hand size reference.</li>
        </ul>`
      },
      {
        heading: "Quick edits on iPhone",
        html: `<ol>
          <li>Photos app → Edit → straighten & crop square/4:5.</li>
          <li>Adjust: slightly increase brilliance, reduce highlights, add a touch of sharpness.</li>
        </ol>
        <p>Apple guide: <a href="https://support.apple.com/guide/iphone/edit-photos-and-videos-iph3d28c894/ios" target="_blank" rel="noopener">Edit photos on iPhone</a>.</p>`
      }
    ]
  },

  "link-in-bio-checkout": {
    title: "Link‑in‑bio checkout in 10 minutes",
    intro: "Build a one‑screen hub that routes DMs to payment, order form, and FAQ—no store needed.",
    seoTitle: "Link‑in‑Bio Checkout in 10 Minutes — No Store Needed",
    seoDescription: "Build a simple link hub that routes DMs to a checkout, order form, and FAQ.",
    readingTime: "5 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "Pick a builder",
        html: `<p>Use free tools like <a href="https://linktr.ee" target="_blank" rel="noopener">Linktree</a> or <a href="https://carrd.co" target="_blank" rel="noopener">Carrd</a>. Keep it to one scroll.</p>`
      },
      {
        heading: "What to include",
        html: `<ul>
          <li><strong>Primary button:</strong> “Buy the [product] — $[price]” → your payment link</li>
          <li><strong>Backup:</strong> “Address form” → Google Form</li>
          <li><strong>FAQ:</strong> ship window, returns, care</li>
          <li><strong>Proof:</strong> 1 photo + 1 short quote</li>
        </ul>`
      },
      {
        heading: "Publish & test",
        html: `<ol>
          <li>Add the URL to your Instagram/WhatsApp profile.</li>
          <li>DM it using a quick reply shortcut after qualification.</li>
          <li>Tap the link yourself and complete a test checkout.</li>
        </ol>`
      }
    ]
  },

  "whatsapp-broadcast-setup": {
    title: "WhatsApp broadcast list setup",
    intro: "Share launches and updates privately with buyers—no group spam, higher engagement.",
    seoTitle: "How to Set Up WhatsApp Broadcast Lists for Sales",
    seoDescription: "Use broadcast lists to share launches and updates privately and drive repeat orders.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "Create your list",
        html: `<ol>
          <li>WhatsApp Business → <strong>More options</strong> → <strong>New broadcast</strong>.</li>
          <li>Add customers who have your number saved (broadcasts deliver only then).</li>
          <li>Name it by segment (e.g., “Leather buyers”).</li>
        </ol>`
      },
      {
        heading: "Send better updates",
        html: `<ul>
          <li>One update per week: new drop, restock, or behind‑the‑scenes.</li>
          <li>Attach a product photo and your payment link.</li>
          <li>Include opt‑out: “Reply STOP to opt out.”</li>
        </ul>
        <p>WhatsApp FAQ: <a href="https://faq.whatsapp.com/1180414079177245" target="_blank" rel="noopener">About broadcast lists</a>.</p>`
      }
    ]
  },

  "instagram-highlights-faq": {
    title: "Instagram Highlights FAQ",
    intro: "Reduce repetitive DMs. Pin answers to ordering, shipping, returns, and care in one Highlight.",
    seoTitle: "Instagram Highlights FAQ — Reduce Repetitive DMs",
    seoDescription: "A fast template for FAQ highlights that answer ordering, shipping, and returns questions.",
    readingTime: "3 min read",
    lastUpdated: "2025-08-12",
    sections: [
      {
        heading: "What to include",
        html: `<ul>
          <li><strong>How to order:</strong> “Tap the link in bio ↗ Buy button.”</li>
          <li><strong>Shipping:</strong> “Ships in 3–5 days from NJ. Tracking by email.”</li>
          <li><strong>Returns:</strong> “30‑day returns on unused items.”</li>
          <li><strong>Care:</strong> “Wipe with damp cloth; avoid soaking.”</li>
        </ul>`
      },
      {
        heading: "Create a Highlight",
        html: `<ol>
          <li>Post 4–6 story cards with the above info (plain backgrounds work best).</li>
          <li>Profile → tap <strong>+</strong> under Highlights → select the FAQ stories.</li>
          <li>Name it “How to order”. Place first in your Highlights row.</li>
        </ol>
        <p>Help: <a href="https://help.instagram.com/450154091312730" target="_blank" rel="noopener">About story highlights</a>.</p>`
      }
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
    "dateModified": data.lastUpdated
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

          {/* Rich sections */}
          {Array.isArray(data.sections) && data.sections.length > 0 ? (
            <article className="prose prose-slate mt-6 max-w-none">
              {data.sections.map((s, i) => (
                <section key={i}>
                  {s.heading ? <h2>{s.heading}</h2> : null}
                  {s.html ? <div dangerouslySetInnerHTML={{ __html: s.html }} /> : null}
                </section>
              ))}
            </article>
          ) : (
            /* Fallback for legacy items */
            (data.items && data.items.length > 0) ? (
              data.listType === "ol" ? (
                <ol className="prose prose-slate mt-6 max-w-none">
                  {data.items.map((it, i) => <li key={i}>{it}</li>)}
                </ol>
              ) : (
                <ul className="prose prose-slate mt-6 max-w-none">
                  {data.items.map((it, i) => <li key={i}>{it}</li>)}
                </ul>
              )
            ) : null
          )}

          <p className="mt-8 text-sm text-slate-500">Last updated: {data.lastUpdated}</p>
        </Container>
      </section>
    </Layout>
  );
}
