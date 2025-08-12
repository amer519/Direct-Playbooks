import Layout from "../components/Layout";
import { Container } from "../components/Container";
export default function Privacy() {
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
          <p className="mt-3 max-w-3xl text-slate-600">We respect your privacy. We only collect the email you submit via the newsletter form. We do not sell or share your data. You can request deletion at any time by contacting hello@yourbrand.com.</p>
        </Container>
      </section>
    </Layout>
  );
}
