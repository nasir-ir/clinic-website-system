import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { articles, specialists, testimonials, treatments } from "@/config/content";
import { ArticleCard } from "@/components/ui/article-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpecialistCard } from "@/components/ui/specialist-card";
import { TreatmentCard } from "@/components/ui/treatment-card";

export function IntroSection() {
  return (
    <section className="intro-section section-pad">
      <Reveal>
        <p className="eyebrow">A little more personal</p>
        <h2 className="intro-statement">
          Your skin is yours.<br />Your care should be <em>too.</em>
        </h2>
      </Reveal>
      <Reveal delay={0.12} className="intro-aside">
        <span className="small-mark">A / 01</span>
        <p>
          We believe great aesthetic care begins with listening. No one-size-fits-all
          plans, no pressure. Just expertise, honest guidance and treatments chosen
          around you.
        </p>
        <Link href="/about/" className="underlined-link">
          The Auréle approach <ArrowUpRight size={15} />
        </Link>
      </Reveal>
    </section>
  );
}

export function TreatmentSection() {
  return (
    <section className="treatment-section section-pad">
      <div className="section-topline">
        <SectionHeading
          eyebrow="Considered care, curated for you"
          title="Find what feels right."
          description="A considered collection of treatments, selected for your skin and your goals."
        />
        <Button href="/treatments/" variant="outline" showArrow>
          Explore all treatments
        </Button>
      </div>
      <div className="treatment-grid">
        {treatments.slice(0, 3).map((treatment, index) => (
          <Reveal key={treatment.slug} delay={index * 0.08}>
            <TreatmentCard treatment={treatment} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PhilosophySection() {
  return (
    <section className="philosophy-section">
      <div className="philosophy-image">
        <Image
          src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=85"
          alt="Carefully selected skincare products"
          fill
          sizes="(max-width: 800px) 100vw, 50vw"
        />
        <span className="image-caption">THE ART OF FEELING GOOD</span>
      </div>
      <div className="philosophy-copy">
        <p className="eyebrow">Our point of view / 02</p>
        <h2>Less about<br />changing you.<br /><em>More about</em><br /><em>caring for you.</em></h2>
        <p>
          We pair clinical knowledge with a human approach. Every recommendation
          has a reason, every question has time, and every plan starts with you.
        </p>
        <Button href="/about/" variant="outline" showArrow>
          Get to know us
        </Button>
        <span className="philosophy-number">02</span>
      </div>
    </section>
  );
}

export function ProofSection() {
  return (
    <section className="proof-section section-pad">
      <div className="proof-intro">
        <p className="eyebrow">The Auréle difference</p>
        <h2>Care with<br /><em>intention.</em></h2>
      </div>
      <div className="proof-list">
        {[
          ["01", "Expert-led, always", "Your care is guided by experienced, qualified professionals."],
          ["02", "Made around you", "A plan that considers your skin, your goals and your life."],
          ["03", "Honest by nature", "Clear conversations, realistic expectations and no pressure."],
        ].map(([number, title, description]) => (
          <div className="proof-item" key={number}>
            <span>{number}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <Plus size={18} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function SpecialistsSection() {
  return (
    <section className="specialists-section section-pad">
      <div className="section-topline">
        <SectionHeading
          eyebrow="Good people. Good hands."
          title="Meet your people."
          description="A team of thoughtful specialists who take the time to understand you."
        />
        <Button href="/specialists/" variant="outline" showArrow>
          Meet the team
        </Button>
      </div>
      <div className="specialist-grid">
        {specialists.map((specialist) => (
          <SpecialistCard key={specialist.name} specialist={specialist} />
        ))}
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="testimonial-section section-pad">
      <div className="testimonial-mark">“</div>
      <p className="eyebrow">Kind words, real experiences</p>
      <h2>{testimonials[0].quote}</h2>
      <div className="testimonial-author">
        <span>{testimonials[0].name}</span>
        <span>{testimonials[0].detail}</span>
      </div>
      <div className="testimonial-pagination">
        <span className="active" /> <span /> <span />
      </div>
    </section>
  );
}

export function JournalSection() {
  return (
    <section className="journal-section section-pad">
      <div className="section-topline">
        <SectionHeading
          eyebrow="A few things worth knowing"
          title="Notes on feeling good."
          description="Thoughts, advice and little reminders from our world."
        />
        <Button href="/journal/" variant="outline" showArrow>
          Visit the journal
        </Button>
      </div>
      <div className="article-grid">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

export function HomeCtaSection() {
  return (
    <section className="home-cta-section">
      <div className="cta-orbit orbit-one" />
      <div className="cta-orbit orbit-two" />
      <p className="eyebrow">Your next chapter starts here</p>
      <h2>Let's make a little<br /><em>time for you.</em></h2>
      <p>Have a question, a goal, or just want to know where to start?</p>
      <Button href="/booking/" variant="secondary" size="lg" showArrow>
        Book your first conversation
      </Button>
    </section>
  );
}
