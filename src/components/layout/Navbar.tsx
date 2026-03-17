"use client";

import { useState } from "react";
import Link from "next/link";
import { Home, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-md shadow-sm group-hover:bg-primary/90 transition-colors">
              <Home className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-heading font-bold text-foreground tracking-tight">
                PropertyInfo<span className="text-accent">India</span>
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/tools" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Tools & Calculators
            </Link>
            <Link href="/property-guides" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Property Guides
            </Link>
            <Link href="/legal-templates" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Legal Templates
            </Link>
            <Link href="/cities" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Cities
            </Link>
            <Link href="/resource-hub" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Resources
            </Link>
            <Link href="/tools" className="btn-primary py-2 px-4 text-sm shadow-sm whitespace-nowrap">
              Get Started
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col space-y-2">
              <Link
                href="/tools"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-base font-medium text-foreground hover:bg-secondary rounded-lg"
              >
                Tools & Calculators
              </Link>
              <Link
                href="/property-guides"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-base font-medium text-foreground hover:bg-secondary rounded-lg"
              >
                Property Guides
              </Link>
              <Link
                href="/legal-templates"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-base font-medium text-foreground hover:bg-secondary rounded-lg"
              >
                Legal Templates
              </Link>
              <Link
                href="/cities"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-base font-medium text-foreground hover:bg-secondary rounded-lg"
              >
                Cities
              </Link>
              <Link
                href="/resource-hub"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-4 py-2 text-base font-medium text-foreground hover:bg-secondary rounded-lg"
              >
                Resources
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
