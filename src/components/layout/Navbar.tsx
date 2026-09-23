"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  // Highlight the active folio
  const isActive = (path: string) => pathname?.startsWith(path);

  return (
    <header className="w-full bg-background pt-8 pb-4">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-[5vw] lg:px-[72px]">
        
        {/* Row 1: Wordmark, Edition Line, Start Button */}
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-4">
          <div className="flex items-baseline gap-6">
            <Link href="/" className="text-[26px] font-heading font-extrabold tracking-tight text-foreground decoration-transparent">
              PropertyInfo<span className="text-accent">India</span>
            </Link>
            <span className="hidden md:inline-block text-[13px] text-muted-foreground uppercase tracking-widest font-semibold">
              Edition — Updated Weekly
            </span>
          </div>
          <Link href="/start" className="btn-primary text-[14px] px-8 py-2">
            Start Now
          </Link>
        </div>

        {/* Row 2: Folio Links */}
        <nav className="masthead-folio">
          <Link 
            href="/cities" 
            className={`hover:text-primary transition-colors ${isActive('/cities') ? 'text-primary' : 'text-foreground'}`}
          >
            <span className="text-muted-foreground mr-1">01</span> Cities & Rates
          </Link>
          <Link 
            href="/tools" 
            className={`hover:text-primary transition-colors ${isActive('/tools') ? 'text-primary' : 'text-foreground'}`}
          >
            <span className="text-muted-foreground mr-1">02</span> Tools
          </Link>
          <Link 
            href="/property-guides" 
            className={`hover:text-primary transition-colors ${isActive('/property-guides') ? 'text-primary' : 'text-foreground'}`}
          >
            <span className="text-muted-foreground mr-1">03</span> Guides
          </Link>
          <Link 
            href="/legal-templates" 
            className={`hover:text-primary transition-colors ${isActive('/legal-templates') ? 'text-primary' : 'text-foreground'}`}
          >
            <span className="text-muted-foreground mr-1">04</span> Templates
          </Link>
          <Link 
            href="/start" 
            className={`hover:text-primary transition-colors ${isActive('/start') ? 'text-primary' : 'text-foreground'}`}
          >
            <span className="text-muted-foreground mr-1">05</span> Plan
          </Link>
        </nav>

      </div>
    </header>
  );
}
