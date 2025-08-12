import Layout from "../components/Layout";
import { Container } from "../components/Container";
export default function Terms() {
  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
          <p className="mt-3 max-w-3xl text-slate-600">All content is provided for educational purposes. Digital products are delivered as downloads and are non-refundable unless required by law. By using this website you agree to our terms.</p>
        </Container>
      </section>
    </Layout>
  );
}
