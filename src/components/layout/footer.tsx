import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-message">
          <p>Skin care, with a little more thought.</p>
          <h2>Start with a conversation.</h2>
          <Button href="/booking/" variant="secondary" showArrow>
            Book a consultation
          </Button>
        </div>

        <div className="footer-links-grid">
          <div>
            <span>Explore</span>
            <Link href="/treatments/">Treatments</Link>
            <Link href="/about/">Our approach</Link>
            <Link href="/specialists/">Specialists</Link>
            <Link href="/journal/">Journal</Link>
          </div>
          <div>
            <span>Contact</span>
            <p>{siteConfig.address}</p>
            <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <Link href="/" className="footer-wordmark">{siteConfig.name}</Link>
        <span>© 2026 {siteConfig.name}. All rights reserved.</span>
        <Link href="/contact/">Contact & privacy</Link>
      </div>
    </footer>
  );
}
