import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PopularCities() {
  const cities = ['Pune', 'Mumbai', 'Bengaluru', 'Chennai', 'Delhi', 'Hyderabad', 'Ahmedabad', 'Kolkata', 'Surat', 'Lucknow', 'Jaipur', 'Bhopal'];

  return (
    <section className="py-20 px-5 sm:px-[5vw] lg:px-[72px] bg-background">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-end mb-10 border-b-[2px] border-foreground/40 pb-6">
          <div>
            <p className="text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground mb-3">12 Cities Tracked</p>
            <h2 className="text-[30px] md:text-[40px] font-heading font-extrabold text-foreground tracking-tight">Construction Rates by City</h2>
          </div>
          <Link href="/cities" className="text-[13px] uppercase tracking-[0.06em] font-bold text-foreground hover:text-primary transition-colors hidden md:flex items-center gap-2">
            View all cities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Ledger Rows */}
        <div className="border-t border-foreground/40">
          {/* Header Row */}
          <div className="flex justify-between items-center py-3 border-b-[2px] border-foreground/40">
            <span className="text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground">City</span>
            <span className="text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground">Action</span>
          </div>
          {cities.map((city) => (
            <Link
              key={city}
              href={`/cities/${city.toLowerCase()}`}
              className="ledger-row py-4 flex justify-between items-center group"
            >
              <span className="text-[15px] font-bold text-foreground group-hover:text-primary transition-colors">{city}</span>
              <span className="text-[13px] text-muted-foreground group-hover:text-primary transition-colors">View Rates</span>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 md:hidden">
          <Link href="/cities" className="btn-secondary inline-flex text-[14px]">
            View all cities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
