import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <p className="eyebrow">404 / A little detour</p>
      <h1>Nothing to<br /><em>see here.</em></h1>
      <Link href="/" className="underlined-link">Back to the beginning ↗</Link>
    </section>
  );
}
