import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-dot" /> A new perspective on skin
        </p>
        <h1>Feel at home<br />in your <em>skin.</em></h1>
        <div className="hero-bottom-copy">
          <p>
            Expert-led skin and aesthetic care, made personal. A thoughtful
            approach to feeling more like yourself.
          </p>
          <div className="hero-actions">
            <Button href="/booking/" size="lg" showArrow>
              Find your treatment
            </Button>
            <Link href="/about/" className="underlined-link">
              Discover Auréle <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <Image
          src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1800&q=90"
          alt="A calm, sunlit skincare treatment space"
          fill
          priority
          sizes="(max-width: 800px) 100vw, 55vw"
          className="hero-image"
        />
        <div className="hero-image-shade" />
        <div className="hero-image-note">
          <Sparkles size={15} />
          <span>Care that feels like you.</span>
        </div>
        <div className="hero-image-index">01 — 04</div>
      </div>

      <div className="hero-scroll-note">
        <ArrowDown size={15} /> Scroll to explore
      </div>
      <div className="hero-side-note">SKIN HEALTH / AESTHETIC CARE / YOU</div>
    </section>
  );
}
