import Layout from "../components/Layout";
import { Container } from "../components/Container";
import { SectionTitle } from "../components/SectionTitle";
import { Card } from "../components/Card";

export default function Tools() {
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <SectionTitle kicker="Stack" title="Tools I use" subtitle="Simple, reliable, low cost." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card title="Stripe Payment Links" hook="Fast checkout without a full store." href="https://stripe.com/payments/payment-links" />
            <Card title="PayPal Buttons" hook="A quick buy now for single products." href="https://www.paypal.com/buttons/" />
            <Card title="Pirate Ship" hook="Easy shipping labels at good rates." href="https://www.pirateship.com/" />
          </div>
        </Container>
      </section>
    </Layout>
  );
}
