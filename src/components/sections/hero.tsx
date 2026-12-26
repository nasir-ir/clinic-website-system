import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="hero-kicker">
          <span aria-hidden="true" />
          Skin health & aesthetic care
        </p>

        <h1>
          {hero.headline}
          <em>{hero.emphasis}</em>
        </h1>

        <p className="hero-description">{hero.description}</p>

        <div className="hero-actions">
          <Button href="/treatments/" size="lg" showArrow>
            Explore treatments
          </Button>
          <Link href="/about/" className="hero-secondary-link">
            Our approach <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <figure className="hero-figure">
        <div className="hero-figure-image">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 54vw"
            className="hero-image"
          />
        </div>
        <figcaption>{hero.imageCaption}</figcaption>
      </figure>
    </section>
  );
}
