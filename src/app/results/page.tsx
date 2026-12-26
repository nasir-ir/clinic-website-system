import Image from "next/image";

export const metadata = {
  title: "Results",
  description: "A considered look at treatment journeys and results.",
};

const resultImages = [
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1100&q=85",
];

export default function ResultsPage() {
  return (
    <>
      <section className="page-hero page-hero-centered">
        <p className="eyebrow">Real care, personal journeys</p>
        <h1>Confidence looks<br /><em>different on everyone.</em></h1>
        <p className="page-lede">
          A space to share treatment journeys, with consent, context and care.
        </p>
      </section>
      <section className="results-note section-pad">
        <p className="eyebrow">A note on results</p>
        <p>Every person and treatment journey is different. Images and outcomes should always be shared with informed consent and appropriate clinical context.</p>
      </section>
      <section className="results-grid section-pad">
        {resultImages.map((image, index) => (
          <div className={`result-image result-image-${index + 1}`} key={image}>
            <Image src={image} alt="Aesthetic clinic treatment detail" fill sizes="(max-width: 700px) 90vw, 45vw" />
            <span>Journey / 0{index + 1}</span>
          </div>
        ))}
      </section>
    </>
  );
}
