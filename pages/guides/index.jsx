import Layout from "../../components/Layout";
import { Container } from "../../components/Container";
import { SectionTitle } from "../../components/SectionTitle";
import { Card } from "../../components/Card";

export default function Guides() {
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <SectionTitle kicker="Guides" title="Step by step playbooks" subtitle="Everything you need to sell direct without a store." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card href="/posts/dm-playbook" title="No budget DMs: IG + WhatsApp" hook="One hour setup with scripts and KPIs." />
            <Card href="/guides/stripe-payment-links" title="Stripe Payment Links in 7 minutes" hook="Take your first order without a storefront." />
            <Card href="/guides/instagram-quick-replies" title="Instagram quick replies pack" hook="Save 12 replies to sell faster." />
            <Card href="/guides/whatsapp-vs-payment-link" title="WhatsApp catalog vs payment link" hook="Choose the faster path to checkout." />
            <Card href="/guides/packaging-under-25" title="Packaging supplies under $25" hook="Affordable tools for a premium unboxing." />
            <Card href="/guides/iphone-photo-setup" title="iPhone photo setup" hook="Clean shots without buying gear." />
            {/* New */}
            <Card href="/guides/link-in-bio-checkout" title="Link‑in‑bio checkout in 10 minutes" hook="Route DMs to a simple payment flow." />
            <Card href="/guides/whatsapp-broadcast-setup" title="WhatsApp broadcast list setup" hook="Send private launch updates that convert." />
            <Card href="/guides/instagram-highlights-faq" title="Instagram Highlights FAQ" hook="Reduce Repetitive DMs with a pinned FAQ." />
          </div>
        </Container>
      </section>
    </Layout>
  );
}
