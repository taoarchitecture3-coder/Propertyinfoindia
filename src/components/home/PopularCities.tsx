import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";

export default function PopularCities() {
  const cities = ['Pune', 'Mumbai', 'Bengaluru', 'Chennai', 'Delhi', 'Hyderabad', 'Ahmedabad', 'Kolkata', 'Surat', 'Lucknow', 'Jaipur', 'Bhopal'];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Explore Popular Cities</h2>
            <p className="text-muted-foreground">Construction rates and property trends across India</p>
          </div>
          <Link href="/cities" className="text-primary font-medium hover:text-primary/90 flex items-center gap-1 hidden md:flex">
            View all cities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {cities.map((city) => (
            <Link
              key={city}
              href={`/cities/${city.toLowerCase()}`}
              className="group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all text-center"
            >
              <div className="bg-secondary w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <Home className="h-5 w-5 text-primary" />
              </div>
              <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{city}</div>
              <div className="text-xs text-muted-foreground mt-1">View Rates</div>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/cities" className="btn-secondary inline-flex">
            View all cities <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
