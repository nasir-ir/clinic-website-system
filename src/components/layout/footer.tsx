import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-message">
          <p className="eyebrow">A good place to begin</p>
          <h2>Make space for<br /><em>feeling like you.</em></h2>
          <Button href="/booking/" variant="secondary" showArrow>
            Start a conversation
          </Button>
        </div>
        <div className="footer-links-grid">
          <div>
            <p className="footer-label">Explore</p>
            <Link href="/treatments/">Treatments</Link>
            <Link href="/about/">Our approach</Link>
            <Link href="/specialists/">Specialists</Link>
            <Link href="/journal/">Journal</Link>
          </div>
          <div>
            <p className="footer-label">Find us</p>
            <span>{siteConfig.address}</span>
            <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <Link href="/" className="footer-wordmark">auréle®</Link>
        <span>© 2026 Auréle Studio. All rights reserved.</span>
        <div>
          <Link href="/contact/">Contact</Link>
          <Link href="/contact/">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
