"use client";

import { Search, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const SEARCH_ITEMS = [
  { title: "Construction Cost Calculator", url: "/tools/construction-cost-calculator", category: "Calculator" },
  { title: "Stamp Duty Calculator", url: "/tools/stamp-duty-calculator", category: "Calculator" },
  { title: "Home Loan EMI Calculator", url: "/tools/home-loan-emi-calculator", category: "Calculator" },
  { title: "Land Area Converter", url: "/tools/land-area-converter", category: "Calculator" },
  { title: "Construction Cost Guide", url: "/property-guides/construction-cost", category: "Guide" },
  { title: "Property Sale Agreement Template", url: "/legal-templates/property-sale-agreement-template", category: "Template" },
];

export default function Hero() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof SEARCH_ITEMS>([]);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    if (value.trim() === "") {
      setResults([]);
    } else {
      const filtered = SEARCH_ITEMS.filter(item => 
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.category.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && results.length > 0) {
      router.push(results[0].url);
    }
  };

  return (
    <section className="relative pt-20 pb-20 border-b border-border bg-background">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-[5vw] lg:px-[72px]">
        <div className="flex flex-col lg:flex-row gap-0 border border-border">
          
          {/* Left Content */}
          <div className="flex-1 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-border">
            <div className="flex items-center gap-2 mb-8">
              <span className="w-2.5 h-2.5 bg-accent block"></span>
              <span className="text-[13px] uppercase tracking-[0.06em] font-semibold text-foreground">Updated for {new Date().getFullYear()} Market Rates</span>
            </div>
            
            <h1 className="text-[40px] md:text-[60px] font-heading font-extrabold text-foreground mb-6 leading-[1.05] tracking-tight">
              50 Cities Priced.<br/>
              Zero Guesswork.
            </h1>
            
            <p className="text-[17px] text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Direct, accurate construction costs, stamp duty rates, and legal templates for the Indian real estate market.
            </p>

            {/* Search Bar Functional */}
            <div ref={searchRef} className="max-w-xl mb-12 relative z-50">
              <div className="relative flex items-center bg-white border-2 border-border focus-within:border-primary transition-all">
                <div className="pl-4 text-muted-foreground">
                  <Search className="h-5 w-5" />
                </div>
                <input 
                  type="text" 
                  value={query}
                  onChange={handleSearch}
                  onFocus={() => setIsFocused(true)}
                  onKeyDown={handleKeyDown}
                  placeholder="Calculate construction cost, stamp duty..." 
                  className="w-full p-4 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-[15px] font-medium rounded-none"
                />
                <button 
                  onClick={() => results.length > 0 && router.push(results[0].url)}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 font-bold transition-colors cursor-pointer rounded-none border-l-2 border-border"
                >
                  Search
                </button>
              </div>

              {/* Search Results Dropdown */}
              {isFocused && query.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-0 bg-white border-2 border-t-0 border-border z-50 rounded-none">
                  {results.length > 0 ? (
                    <div className="py-0">
                      {results.map((item, index) => (
                        <Link 
                          key={index} 
                          href={item.url}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 transition-colors border-b border-border last:border-0"
                          onClick={() => setIsFocused(false)}
                        >
                          <div>
                            <div className="text-[15px] font-bold text-foreground">{item.title}</div>
                            <div className="text-[12px] text-muted-foreground uppercase tracking-wider">{item.category}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-left text-muted-foreground text-[13px]">
                      No results found for "{query}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row items-baseline gap-6">
              <Link
                href="/start"
                className="btn-primary text-[15px]"
              >
                Start Your Project Plan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-[13px] text-muted-foreground uppercase tracking-[0.06em] font-semibold">Free • 2 min</span>
            </div>
          </div>

          {/* Right Visual - Ledger List */}
          <div className="w-full lg:w-[40%] bg-surface flex flex-col justify-center p-8 md:p-12">
            <h3 className="text-[14px] uppercase tracking-[0.06em] font-bold mb-6 text-foreground">Top Tools</h3>
            <div className="flex flex-col border-t border-border">
              <Link href="/tools/construction-cost-calculator" className="ledger-row py-4 flex justify-between items-center group">
                <span className="text-[15px] font-bold text-foreground group-hover:text-primary transition-colors">Construction Cost</span>
                <span className="text-[13px] text-muted-foreground font-mono">01</span>
              </Link>
              <Link href="/tools/stamp-duty-calculator" className="ledger-row py-4 flex justify-between items-center group">
                <span className="text-[15px] font-bold text-foreground group-hover:text-primary transition-colors">Stamp Duty</span>
                <span className="text-[13px] text-muted-foreground font-mono">02</span>
              </Link>
              <Link href="/tools/home-loan-emi-calculator" className="ledger-row py-4 flex justify-between items-center group">
                <span className="text-[15px] font-bold text-foreground group-hover:text-primary transition-colors">Home Loan EMI</span>
                <span className="text-[13px] text-muted-foreground font-mono">03</span>
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
