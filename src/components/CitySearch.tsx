'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Home, ArrowRight, Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/Input';

interface City {
  city: string;
  state: string;
  cost_low: number;
  cost_high: number;
  avg_cost: number;
  material_percent: number;
  labor_percent: number;
}

interface CitySearchProps {
  cities: City[];
}

export default function CitySearch({ cities }: CitySearchProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) return cities;
    
    const query = searchQuery.toLowerCase().trim();
    return cities.filter(city => 
      city.city.toLowerCase().includes(query) || 
      city.state.toLowerCase().includes(query)
    );
  }, [cities, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="max-w-md mx-auto relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <Input
          type="text"
          placeholder="Search for a city or state..."
          className="pl-10 h-12 text-lg shadow-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && filteredCities.length === 0 && (
          <div className="absolute top-full mt-2 w-full p-4 bg-card border border-border rounded-none shadow-none text-center text-muted-foreground z-10">
            No cities found matching "{searchQuery}"
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCities.map((cityData) => (
          <Link
            key={`${cityData.city}-${cityData.state}`}
            href={`/cities/${cityData.city.toLowerCase()}`}
            className="group bg-card p-6 rounded-none shadow-none border border-border hover:shadow-none hover:border-primary/20 transition-all flex items-center gap-4 ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="bg-secondary w-16 h-16 rounded-none flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
              <Home className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-heading font-bold text-foreground group-hover:text-primary transition-colors truncate">{cityData.city}</h3>
              <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1 truncate">
                <MapPin className="h-3 w-3" /> {cityData.state}
              </p>
              <div className="flex items-center text-xs font-medium text-muted-foreground gap-1 group-hover:text-primary transition-colors">
                View Detailed Cost <ArrowRight className="h-3 w-3" />
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-muted-foreground mb-1">Cost Range</p>
              <p className="text-lg font-bold text-foreground">₹{cityData.cost_low} - ₹{cityData.cost_high}</p>
              <p className="text-[10px] text-muted-foreground">/sq ft</p>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredCities.length === 0 && searchQuery && (
         <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              We couldn't find any cities matching your search.
            </p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 text-primary hover:underline font-medium"
            >
              Clear search to see all cities
            </button>
         </div>
      )}
    </div>
  );
}
