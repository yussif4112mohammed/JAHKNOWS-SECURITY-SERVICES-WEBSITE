"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Shield, Phone } from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "navbar fixed top-0 w-full transition-all duration-300 z-50 bg-surface",
        scrolled ? "border-b border-border shadow-sm py-2" : "border-b border-border py-4"
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group flex-shrink-0"
            aria-label="JAH Security Solutions — Home"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 bg-primary shadow-sm"
            >
              <span className="font-heading font-black text-white text-lg tracking-tighter">JS</span>
            </div>
            <div>
              <span
                className="font-heading font-black text-xl tracking-tight leading-tight block text-primary uppercase"
              >
                JAH Security
              </span>
              <span
                className="text-xs leading-none block text-accent tracking-[0.2em] font-bold uppercase mt-0.5"
              >
                Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 text-primary hover:text-accent hover:bg-bg font-heading tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phones.ghana[0]}`}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-all duration-200 text-primary hover:text-accent"
            >
              <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{COMPANY.phones.ghana[0]}</span>
            </a>
            <Link href="/quote" className="btn-primary text-sm py-2.5 px-6 shadow-sm hover:shadow-md">
              <span>Free Quote</span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors duration-200 text-slate-600 hover:bg-slate-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-0 top-20 z-50 overflow-y-auto bg-white"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="px-6 py-8 space-y-2" role="navigation" aria-label="Mobile navigation links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-4 rounded-xl text-base font-semibold transition-all duration-200 text-primary font-heading border-b border-border/50 hover:bg-surface hover:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-8 space-y-4">
              <a
                href={`tel:${COMPANY.phones.ghana[0]}`}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-border text-primary font-bold bg-surface"
                onClick={() => setMobileOpen(false)}
              >
                <Phone className="w-5 h-5 text-accent" aria-hidden="true" />
                {COMPANY.phones.ghana[0]}
              </a>
              <Link
                href="/quote"
                className="btn-primary w-full justify-center py-4 text-base"
                onClick={() => setMobileOpen(false)}
              >
                <span>Request Free Quote</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
