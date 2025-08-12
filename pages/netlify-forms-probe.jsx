export default function Probe() {
  return (
    <div className="hidden">
      <form name="newsletter" method="POST" data-netlify="true" hidden>
        <input type="email" name="email" />
        <input type="hidden" name="form-name" value="newsletter" />
      </form>
    </div>
  );
}
