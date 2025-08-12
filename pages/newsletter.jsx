import Layout from "../components/Layout";
import { Container } from "../components/Container";

export default function Newsletter() {
  const submitToNetlify = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!data.has("form-name")) data.append("form-name", "newsletter");
    try {
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      window.location.href = "/thank-you.html";
    } catch (err) {
      alert("Sorry — something went wrong. Please try again.");
    }
  };

  return (
    <Layout>
      <section className="py-14 md:py-20">
        <Container>
          <h1 className="text-3xl font-bold text-slate-900">Newsletter</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Get short, practical playbooks. Join with your email and I will send the DM Sales Kit PDF to your inbox.</p>
          <form name="newsletter" onSubmit={submitToNetlify} className="mt-5 flex max-w-md gap-2">
            <input type="hidden" name="form-name" value="newsletter" />
            <p className="hidden"><label>Don’t fill this out if you’re human: <input name="bot-field" /></label></p>
            <input name="email" type="email" required placeholder="you@example.com" className="w-full flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none ring-sky-300 focus:border-sky-400 focus:ring-2" />
            <button type="submit" className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800">Join</button>
          </form>
        </Container>
      </section>
    </Layout>
  );
}
