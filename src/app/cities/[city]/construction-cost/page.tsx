import { supabase } from '@/lib/supabase';
import ConstructionCostCalculator from '@/components/ConstructionCostCalculator';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Building2, MapPin, TrendingUp, Info } from 'lucide-react';

import LeadCaptureForm from '@/components/LeadCaptureForm';

export const revalidate = 86400;

export async function generateStaticParams() {
  const { data: cities } = await supabase.from('construction_cost').select('city');
  if (!cities) return [];
  return cities.map((city) => ({
    city: city.city.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const { data: cityData } = await supabase
    .from('construction_cost')
    .select('city, state, cost_low, cost_avg, cost_high, labor_percent, material_percent, last_updated')
    .ilike('city', city)
    .single();

  if (!cityData) {
    return {
      title: 'City Not Found',
    };
  }

  return {
    title: `Construction Cost in ${cityData.city} (2026) - Per Sq. Ft. Rates`,
    description: `Detailed construction cost analysis for ${cityData.city}. Material vs Labour breakdown, current market rates (₹${cityData.cost_low} - ₹${cityData.cost_high}/sq ft), and cost calculator.`,
  };
}

export default async function CityConstructionCostPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const { data: cityData } = await supabase
    .from('construction_cost')
    .select('city, state, cost_low, cost_avg, cost_high, labor_percent, material_percent, last_updated')
    .ilike('city', city)
    .single();

  if (!cityData) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href={`/cities/${city.toLowerCase()}`} className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium group">
          <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to {cityData.city} Overview
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-card rounded-none p-8 shadow-none border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-secondary p-3 rounded-none">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-heading font-bold text-foreground">Construction Cost in {cityData.city}</h1>
                  <p className="text-muted-foreground">Updated {cityData.last_updated ? new Date(cityData.last_updated).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'March 2026'} • residential properties</p>
                </div>
              </div>

              <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Planning to build a home in <strong>{cityData.city}, {cityData.state}</strong>? The average construction cost currently ranges from 
                  <strong> ₹{cityData.cost_low} to ₹{cityData.cost_high} per sq ft</strong>. 
                  This estimate covers standard "grey structure" and finishing costs.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 not-prose">
                  <div className="bg-secondary/20 p-4 rounded-none border border-border text-center">
                    <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Avg Rate</p>
                    <p className="text-2xl font-bold text-foreground">₹{cityData.cost_avg}<span className="text-sm font-normal text-muted-foreground">/sq ft</span></p>
                  </div>
                  <div className="bg-secondary/20 p-4 rounded-none border border-border text-center">
                    <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Labour</p>
                    <p className="text-2xl font-bold text-blue-600">{cityData.labor_percent}%</p>
                  </div>
                  <div className="bg-secondary/20 p-4 rounded-none border border-border text-center">
                    <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Material</p>
                    <p className="text-2xl font-bold text-green-600">{cityData.material_percent}%</p>
                  </div>
                </div>

                <h3>Cost Breakdown for {cityData.city}</h3>
                <p>
                  In {cityData.city}, material costs account for approximately {cityData.material_percent}% of the total budget, driven by prices of cement, steel, and sand. Labour charges make up the remaining {cityData.labor_percent}%.
                </p>
                <ul>
                  <li><strong>Standard Quality:</strong> ₹{cityData.cost_low} - ₹{cityData.cost_avg} / sq ft</li>
                  <li><strong>Premium Quality:</strong> ₹{cityData.cost_avg} - ₹{cityData.cost_high} / sq ft</li>
                </ul>

                <h3>Local Factors</h3>
                <p>
                  Construction in {cityData.city} is influenced by local soil conditions, availability of river sand vs M-sand, and municipal regulations in {cityData.state}.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Calculate Your Project Cost</h2>
              <ConstructionCostCalculator selectedCity={cityData.city} />
            </div>

             <div className="bg-blue-50/50 border border-blue-100 rounded-none p-6">
                <h3 className="text-lg font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Did you know?
                </h3>
                <p className="text-blue-800 text-sm">
                  You can reduce construction costs in {cityData.city} by up to 15% by sourcing materials locally and planning your purchases during the non-monsoon season.
                </p>
             </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LeadCaptureForm />

            <div className="bg-card rounded-none p-6 shadow-none border border-border">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2 font-heading">
                <TrendingUp className="h-5 w-5 text-primary" />
                Market Trends
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Material prices in {cityData.state} generally peak during pre-monsoon months.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Cement (Bag)</span>
                  <span className="font-medium text-foreground">₹380 - ₹450</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Steel (Kg)</span>
                  <span className="font-medium text-foreground">₹65 - ₹75</span>
                </div>
              </div>
            </div>
            
             <div className="bg-card rounded-none p-6 shadow-none border border-border">
              <h3 className="font-semibold text-foreground mb-4 font-heading">Related Tools</h3>
              <ul className="space-y-3">
                 <li>
                   <Link href="/tools/construction-material-calculator" className="text-sm text-primary hover:underline">Material Estimator</Link>
                 </li>
                 <li>
                   <Link href="/tools/land-area-converter" className="text-sm text-primary hover:underline">Land Area Converter</Link>
                 </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
