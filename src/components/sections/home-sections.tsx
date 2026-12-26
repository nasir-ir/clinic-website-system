import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, specialists, testimonials, treatments } from "@/config/content";
import { Button } from "@/components/ui/button";

export function IntroSection() {
  return (
    <section className="intro-section section-pad">
      <h2>
        Good skin care starts with understanding what matters to you.
      </h2>
      <div className="intro-aside">
        <p>
          Your skin, your goals and your everyday life are all part of the
          conversation. We take time to understand them before recommending a
          treatment or routine.
        </p>
        <Link href="/about/" className="text-link">
          Get to know our approach <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export function TreatmentSection() {
  const [featuredTreatment, ...otherTreatments] = treatments;

  return (
    <section className="treatment-section section-pad">
      <div className="section-heading-row">
        <div>
          <h2>Treatments that start with you.</h2>
          <p>
            Explore considered options for skin health and aesthetic care.
            Your specialist can help you understand what may be right for you.
          </p>
        </div>
        <Button href="/treatments/" variant="outline" showArrow>
          View all treatments
        </Button>
      </div>

      <div className="treatment-feature">
        <Link
          href={`/treatments/${featuredTreatment.slug}/`}
          className="treatment-feature-image"
        >
          <Image
            src={featuredTreatment.image}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <span>Explore featured treatment <ArrowUpRight size={17} /></span>
        </Link>

        <div className="treatment-feature-copy">
          <p>{featuredTreatment.category}</p>
          <h3>{featuredTreatment.name}</h3>
          <span>{featuredTreatment.shortDescription}</span>
          <Link href={`/treatments/${featuredTreatment.slug}/`} className="text-link">
            Discover this treatment <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="treatment-list">
        {otherTreatments.map((treatment) => (
          <Link
            href={`/treatments/${treatment.slug}/`}
            className="treatment-list-item"
            key={treatment.slug}
          >
            <span>{treatment.category}</span>
            <h3>{treatment.name}</h3>
            <p>{treatment.shortDescription}</p>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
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
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=85"
          alt="A warm, thoughtfully designed interior"
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
        />
      </div>
      <div className="philosophy-copy">
        <h2>Clear advice. Considered treatment. Care that feels human.</h2>
        <p>
          We believe confidence comes from understanding your options. That
          means honest conversations, realistic expectations and a plan built
          around you — never pressure to do more.
        </p>
        <Button href="/about/" variant="outline" showArrow>
          How we work
        </Button>
      </div>
    </section>
  );
}

export function ProofSection() {
  const principles = [
    {
      title: "Listen before recommending",
      description:
        "Your questions, preferences and comfort shape the conversation from the start.",
    },
    {
      title: "Explain the options clearly",
      description:
        "Understand the approach, the considerations and what to expect before deciding.",
    },
    {
      title: "Keep your care personal",
      description:
        "Recommendations should reflect your skin, your goals and your individual needs.",
    },
  ];

  return (
    <section className="proof-section section-pad">
      <div className="proof-intro">
        <h2>A better experience is built on the details.</h2>
        <p>
          The way we care matters just as much as the treatment itself.
        </p>
      </div>
      <div className="proof-list">
        {principles.map((principle) => (
          <article className="proof-item" key={principle.title}>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SpecialistsSection() {
  const [leadSpecialist, ...otherSpecialists] = specialists;

  return (
    <section className="specialists-section section-pad">
      <div className="section-heading-row">
        <div>
          <h2>Good care starts with good people.</h2>
          <p>
            Get to know the specialists who make time for your questions and
            take a thoughtful approach to every consultation.
          </p>
        </div>
        <Button href="/specialists/" variant="outline" showArrow>
          Meet the team
        </Button>
      </div>

      <div className="specialist-feature">
        <div className="specialist-feature-image">
          <Image
            src={leadSpecialist.image}
            alt={leadSpecialist.name}
            fill
            sizes="(max-width: 760px) 100vw, 43vw"
          />
        </div>
        <div className="specialist-feature-copy">
          <p>{leadSpecialist.role}</p>
          <h3>{leadSpecialist.name}</h3>
          <span>{leadSpecialist.focus}</span>
          <div className="specialist-directory">
            {otherSpecialists.map((specialist) => (
              <div key={specialist.name}>
                <span>{specialist.role}</span>
                <strong>{specialist.name}</strong>
                <small>{specialist.focus}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="testimonial-section section-pad">
      <p>What a considered experience can feel like</p>
      <blockquote>“{testimonials[0].quote}”</blockquote>
      <div className="testimonial-author">
        <strong>{testimonials[0].name}</strong>
        <span>{testimonials[0].detail}</span>
      </div>
    </section>
  );
}

export function JournalSection() {
  const [featuredArticle, ...otherArticles] = articles;

  return (
    <section className="journal-section section-pad">
      <div className="section-heading-row">
        <div>
          <h2>Good things to know about your skin.</h2>
          <p>Clear, useful notes from the world of skin health and care.</p>
        </div>
        <Button href="/journal/" variant="outline" showArrow>
          Read the journal
        </Button>
      </div>

      <div className="journal-feature">
        <Link
          href={`/journal/${featuredArticle.slug}/`}
          className="journal-feature-image"
        >
          <Image
            src={featuredArticle.image}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 54vw"
          />
        </Link>
        <div className="journal-feature-copy">
          <span>{featuredArticle.category} · {featuredArticle.readTime}</span>
          <h3>
            <Link href={`/journal/${featuredArticle.slug}/`}>
              {featuredArticle.title}
            </Link>
          </h3>
          <p>{featuredArticle.excerpt}</p>
          <Link href={`/journal/${featuredArticle.slug}/`} className="text-link">
            Read the article <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="journal-list">
        {otherArticles.map((article) => (
          <Link
            href={`/journal/${article.slug}/`}
            key={article.slug}
            className="journal-list-item"
          >
            <span>{article.category}</span>
            <strong>{article.title}</strong>
            <span>{article.readTime}</span>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HomeCtaSection() {
  return (
    <section className="home-cta-section">
      <div>
        <p>Your next step can be a conversation.</p>
        <h2>Let's talk about your skin.</h2>
      </div>
      <Button href="/booking/" variant="secondary" size="lg" showArrow>
        Book a consultation
      </Button>
    </section>
  );
}
