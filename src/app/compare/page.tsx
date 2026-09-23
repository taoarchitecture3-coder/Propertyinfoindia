import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Building2, TrendingUp, Info } from 'lucide-react';

export const revalidate = 86400;

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ city1: string; city2: string }> }) {
  const { city1, city2 } = await searchParams;

  if (!city1 || !city2) {
    return (
      <div className="min-h-screen bg-background py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
           <h1 className="text-3xl font-bold">Compare Cities</h1>
           <p className="text-muted-foreground mt-4">Please select two cities to compare.</p>
           <Link href="/cities" className="text-primary mt-4 inline-block">Go to Cities List</Link>
        </div>
      </div>
    );
  }

  const { data: compareData } = await supabase
    .from('construction_cost')
    .select('city, state, cost_low, cost_avg, cost_high, labor_percent, material_percent, last_updated')
    .or(`city.ilike.${city1},city.ilike.${city2}`);

  if (!compareData || compareData.length < 2) {
      return (
        <div className="min-h-screen bg-background py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
             <h1 className="text-3xl font-bold">Comparison Error</h1>
             <p className="text-muted-foreground mt-4">Could not find data for one or both cities.</p>
             <Link href="/cities" className="text-primary mt-4 inline-block">Go to Cities List</Link>
          </div>
        </div>
      );
  }

  // Fetch stamp duty for states
  const states = [...new Set(compareData.map(c => c.state))];
  const { data: stampData } = await supabase
    .from('stamp_duty')
    .select('state, male, female, registration_fee')
    .in('state', states);

  // Helper to get data for a city
  const getCity = (name: string) => compareData?.find(c => c.city.toLowerCase() === name.toLowerCase());
  const getStamp = (stateName: string) => stampData?.find(s => s.state === stateName);

  const c1 = getCity(city1);
  const c2 = getCity(city2);

  if (!c1 || !c2) return <div>One or both cities not found.</div>;

  const s1 = getStamp(c1.state);
  const s2 = getStamp(c2.state);

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/cities" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Cities
        </Link>
        
        <h1 className="text-3xl font-heading font-bold text-foreground mb-8 text-center">
          Compare: {c1.city} vs {c2.city}
        </h1>

        <div className="grid grid-cols-3 gap-px border border-border rounded-none overflow-hidden bg-border shadow-none">
            {/* Header */}
            <div className="p-4 bg-secondary/50 font-bold text-muted-foreground flex items-center">Metric</div>
            <div className="p-4 bg-card font-bold text-center text-foreground flex items-center justify-center">{c1.city}</div>
            <div className="p-4 bg-card font-bold text-center text-foreground flex items-center justify-center">{c2.city}</div>

            {/* State */}
            <div className="p-4 bg-secondary/20 text-sm font-medium flex items-center">State</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">{c1.state}</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">{c2.state}</div>

            {/* Avg Cost */}
            <div className="p-4 bg-secondary/20 text-sm font-medium flex items-center">Avg Construction Cost</div>
            <div className="p-4 bg-card text-center font-bold text-primary flex items-center justify-center">₹{c1.cost_avg}/sq ft</div>
            <div className="p-4 bg-card text-center font-bold text-primary flex items-center justify-center">₹{c2.cost_avg}/sq ft</div>

            {/* Range */}
            <div className="p-4 bg-secondary/20 text-sm font-medium flex items-center">Cost Range</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">₹{c1.cost_low} - ₹{c1.cost_high}</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">₹{c2.cost_low} - ₹{c2.cost_high}</div>

            {/* Material/Labor */}
            <div className="p-4 bg-secondary/20 text-sm font-medium flex items-center">Material / Labor Split</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">{c1.material_percent}% / {c1.labor_percent}%</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">{c2.material_percent}% / {c2.labor_percent}%</div>

            {/* Stamp Duty */}
            <div className="p-4 bg-secondary/20 text-sm font-medium flex items-center">Stamp Duty (Male/Female)</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">
                {s1 ? `${s1.male}% / ${s1.female}%` : 'N/A'}
            </div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">
                {s2 ? `${s2.male}% / ${s2.female}%` : 'N/A'}
            </div>

             {/* Registration */}
            <div className="p-4 bg-secondary/20 text-sm font-medium flex items-center">Registration Fee</div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">
                {s1 ? `${s1.registration_fee}%` : 'N/A'}
            </div>
            <div className="p-4 bg-card text-center text-sm flex items-center justify-center">
                {s2 ? `${s2.registration_fee}%` : 'N/A'}
            </div>
        </div>
      </div>
    </div>
  );
}
