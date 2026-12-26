"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement-bar">
        <span>Thoughtful care. A little more you.</span>
        <Link href="/booking/">
          Discover your first consultation <ArrowUpRight size={12} />
        </Link>
      </div>

      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Auréle home">
          auréle<span>®</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Button href="/booking/" size="sm" showArrow>
            Book a visit
          </Button>
          <button
            className="mobile-menu-button"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              <span>0{index + 1}</span>
              {item.label}
              <ArrowUpRight size={19} />
            </Link>
          ))}
          <Link href="/booking/" className="mobile-nav-cta" onClick={closeMenu}>
            Book a consultation <ArrowUpRight size={18} />
          </Link>
          <p>{siteConfig.address}</p>
        </nav>
      )}
    </>
  );
}
