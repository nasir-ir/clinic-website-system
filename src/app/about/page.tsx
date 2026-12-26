import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = {
  title: "Our approach",
  description: "Discover the Auréle approach to skin and aesthetic care.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero-split">
        <div>
          <p className="eyebrow">A little about us / 01</p>
          <h1>Care that sees<br /><em>the whole you.</em></h1>
          <p className="page-lede">
            We created Auréle around a simple thought: feeling good in your skin
            should feel personal, never prescriptive.
          </p>
        </div>
        <div className="page-hero-image">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
            alt="Calm, considered clinic interior"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>
      <section className="about-story section-pad">
        <SectionHeading
          eyebrow="Our philosophy"
          title="Good care starts with a good conversation."
          description="We take time to understand what matters to you, explain your options and create a plan that feels right."
        />
        <div className="about-values">
          <article><span>01</span><h3>Listen first.</h3><p>Your goals, questions and comfort come before any recommendation.</p></article>
          <article><span>02</span><h3>Know your craft.</h3><p>Our approach is grounded in professional expertise and considered practice.</p></article>
          <article><span>03</span><h3>Keep it human.</h3><p>Clear advice, realistic expectations and care without pressure.</p></article>
        </div>
      </section>
      <section className="about-image-band">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
          alt="Auréle-inspired warm and minimal interior"
          fill
          sizes="100vw"
        />
        <div><p className="eyebrow">A space to feel at ease</p><h2>Thoughtfully<br /><em>considered.</em></h2></div>
      </section>
      <section className="about-end section-pad">
        <p className="eyebrow">Come as you are</p>
        <h2>We'd love to<br /><em>meet you.</em></h2>
        <Button href="/booking/" showArrow>Book a conversation</Button>
      </section>
    </>
  );
}
