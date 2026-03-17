"use client";

import { Search, CheckCircle, ArrowRight, FileText, Calculator, FileCheck } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const SEARCH_ITEMS = [
  { title: "Construction Cost Calculator", url: "/tools/construction-cost-calculator", category: "Calculator", icon: Calculator },
  { title: "Construction Material Calculator", url: "/tools/construction-material-calculator", category: "Calculator", icon: Calculator },
  { title: "Home Loan EMI Calculator", url: "/tools/home-loan-emi-calculator", category: "Calculator", icon: Calculator },
  { title: "Land Area Converter", url: "/tools/land-area-converter", category: "Calculator", icon: Calculator },
  { title: "Loan Eligibility Calculator", url: "/tools/loan-eligibility-calculator", category: "Calculator", icon: Calculator },
  { title: "Stamp Duty Calculator", url: "/tools/stamp-duty-calculator", category: "Calculator", icon: Calculator },
  { title: "Construction Cost Guide", url: "/property-guides/construction-cost", category: "Guide", icon: FileText },
  { title: "Stamp Duty Explained", url: "/property-guides/stamp-duty-explained", category: "Guide", icon: FileText },
  { title: "Property Sale Agreement Template", url: "/legal-templates/property-sale-agreement-template", category: "Template", icon: FileCheck },
  { title: "Rental Agreement Template", url: "/legal-templates/rental-agreement-template", category: "Template", icon: FileCheck },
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
    <section className="relative pt-24 pb-32 overflow-visible bg-background">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8 border border-border">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Updated for {new Date().getFullYear()} Market Rates
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6 leading-[1.1]">
              Smart Decisions for <br/>
              <span className="text-accent italic">Indian Real Estate</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Navigate property investment with confidence. Accurate construction estimates, stamp duty calculators, and legal guides tailored for you.
            </p>

            {/* Search Bar Functional */}
            <div ref={searchRef} className="max-w-xl mx-auto lg:mx-0 mb-12 relative group z-50">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative flex items-center bg-white rounded-lg shadow-sm border border-input p-1.5 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <div className="pl-3 text-muted-foreground">
                  <Search className="h-5 w-5" />
                </div>
                <input 
                  type="text" 
                  value={query}
                  onChange={handleSearch}
                  onFocus={() => setIsFocused(true)}
                  onKeyDown={handleKeyDown}
                  placeholder="Calculate construction cost, stamp duty..." 
                  className="w-full p-3 bg-transparent outline-none text-foreground placeholder:text-muted-foreground/70 font-medium"
                />
                <button 
                  onClick={() => results.length > 0 && router.push(results[0].url)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-medium transition-colors cursor-pointer active:scale-[0.98]"
                >
                  Search
                </button>
              </div>

              {/* Search Results Dropdown */}
              {isFocused && query.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-border overflow-hidden max-h-80 overflow-y-auto z-50 animate-in fade-in zoom-in-95 duration-200">
                  {results.length > 0 ? (
                    <div className="py-2">
                      {results.map((item, index) => (
                        <Link 
                          key={index} 
                          href={item.url}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors group"
                          onClick={() => setIsFocused(false)}
                        >
                          <div className="p-2 bg-secondary/50 rounded-lg text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            <item.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{item.title}</div>
                            <div className="text-xs text-muted-foreground">{item.category}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-muted-foreground">
                      No results found for "{query}"
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Popular:</span>
                <Link href="/tools/construction-cost-calculator" className="hover:text-accent underline decoration-dotted transition-colors">Construction Cost</Link>
                <Link href="/tools/stamp-duty-calculator" className="hover:text-accent underline decoration-dotted transition-colors">Stamp Duty</Link>
                <Link href="/tools/home-loan-emi-calculator" className="hover:text-accent underline decoration-dotted transition-colors">EMI</Link>
              </div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-secondary-foreground/70" />
                <span>50+ Cities Covered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-secondary-foreground/70" />
                <span>Updated Daily</span>
              </div>
            </div>
          </div>

          {/* Right Visual - Abstract Representation */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative hidden lg:block">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/30 border border-border/50 p-8">
               {/* Abstract UI Mockup to replace generic blob */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white rounded-xl shadow-2xl border border-border p-6 transform rotate-[-6deg] hover:rotate-0 transition-transform duration-700 ease-out">
                  <div className="h-4 w-1/3 bg-secondary rounded mb-6"></div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-secondary/50 rounded"></div>
                    <div className="h-2 w-5/6 bg-secondary/50 rounded"></div>
                    <div className="h-2 w-4/6 bg-secondary/50 rounded"></div>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                     <div className="h-20 bg-primary/5 rounded-lg border border-primary/10"></div>
                     <div className="h-20 bg-accent/5 rounded-lg border border-accent/10"></div>
                  </div>
               </div>
               
               {/* Floating Badge */}
               <div className="absolute bottom-12 right-12 bg-white p-4 rounded-lg shadow-xl border border-border max-w-[200px] animate-bounce duration-[3000ms]">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <ArrowRight className="h-4 w-4 -rotate-45" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Market Trend</div>
                      <div className="text-sm font-bold text-green-600">+12.5%</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
