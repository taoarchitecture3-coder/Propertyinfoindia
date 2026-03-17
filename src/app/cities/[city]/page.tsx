import constructionData from '@/data/constructionData.json';
import cityInsights from '@/data/cityInsights.json';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2, MapPin, TrendingUp, Calculator, FileText, CheckCircle, AlertCircle, Info, ExternalLink, MessageSquarePlus } from 'lucide-react';

export async function generateStaticParams() {
  return constructionData.cities.map((city) => ({
    city: city.city.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const cityData = constructionData.cities.find(
    (c) => c.city.toLowerCase() === city.toLowerCase()
  );

  if (!cityData) {
    return {
      title: 'City Not Found',
    };
  }

  return {
    title: `Property Information for ${cityData.city}, ${cityData.state}`,
    description: `Complete property guide for ${cityData.city}. Construction costs, stamp duty charges, property tax, and market trends.`,
  };
}

export default async function CityHubPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const cityData = constructionData.cities.find(
    (c) => c.city.toLowerCase() === city.toLowerCase()
  );

  const insightData = cityInsights.city_insights.find(
    (c) => c.city.toLowerCase() === city.toLowerCase()
  );

  if (!cityData) {
    notFound();
  }

  // Fallback logic
  const marketInsights = insightData?.market_insights || [
    `Growing infrastructure and connectivity in ${cityData.state}.`,
    "Steady appreciation in residential property rates.",
    "Availability of affordable housing options."
  ];

  // Safely access fields that might be in either dataset
  const confidence = insightData?.confidence || cityData.confidence || 'medium';
  const sources = insightData?.sources || cityData.sources || [];
  const lastVerified = insightData ? cityInsights.last_verified : (cityData.last_verified || '2026-03');

  const getConfidenceBadge = (conf: string) => {
    switch (conf.toLowerCase()) {
      case 'high':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"><CheckCircle className="w-3 h-3 mr-1" /> High Confidence</span>;
      case 'medium':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"><Info className="w-3 h-3 mr-1" /> Medium Confidence</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"><AlertCircle className="w-3 h-3 mr-1" /> Low Confidence</span>;
    }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/cities" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium group">
          <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to All Cities
        </Link>

        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-secondary p-4 rounded-2xl">
                <MapPin className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-heading font-bold text-foreground">{cityData.city}</h1>
                <p className="text-lg text-muted-foreground">{cityData.state}, India</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              {getConfidenceBadge(confidence)}
              <p className="text-xs text-muted-foreground">Last verified: {lastVerified}</p>
            </div>
          </div>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            Explore property rates, construction costs, and legal charges for real estate in {cityData.city}. 
            Whether you are building a new home or buying an apartment, find all the data you need here.
          </p>
        </div>

        <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Tools & Data for {cityData.city}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Construction Cost Card */}
          <Link href={`/cities/${city.toLowerCase()}/construction-cost`} className="group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all">
            <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">Construction Cost</h3>
            <p className="text-muted-foreground mb-4">
              Range: <span className="font-semibold text-foreground">₹{cityData.cost_low} - ₹{cityData.cost_high}/sq ft</span>
            </p>
            <span className="text-sm font-medium text-primary group-hover:translate-x-1 inline-flex items-center transition-transform">View Detailed Analysis <ArrowRight className="h-3 w-3 ml-1" /></span>
          </Link>

          {/* Stamp Duty Card (Linking to general tool for now) */}
          <Link href="/tools/stamp-duty-calculator" className="group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all">
            <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">Stamp Duty & Charges</h3>
            <p className="text-muted-foreground mb-4">
              Calculate registration fees and stamp duty for property in {cityData.state}.
            </p>
            <span className="text-sm font-medium text-primary group-hover:translate-x-1 inline-flex items-center transition-transform">Calculate Now <ArrowRight className="h-3 w-3 ml-1" /></span>
          </Link>

          {/* EMI Calculator Card */}
          <Link href="/tools/home-loan-emi-calculator" className="group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all">
            <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Calculator className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">Home Loan EMI</h3>
            <p className="text-muted-foreground mb-4">
              Plan your budget for buying a home in {cityData.city}.
            </p>
            <span className="text-sm font-medium text-primary group-hover:translate-x-1 inline-flex items-center transition-transform">Check Eligibility <ArrowRight className="h-3 w-3 ml-1" /></span>
          </Link>

        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-heading font-bold text-foreground">Market Insights</h2>
            <button className="hidden sm:inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
              <MessageSquarePlus className="h-4 w-4 mr-1.5" />
              Suggest a correction
            </button>
          </div>
          
          <div className="bg-secondary/10 rounded-2xl p-8 border border-border">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
               <div>
                 <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                   <TrendingUp className="h-5 w-5 text-primary" />
                   Why invest in {cityData.city}?
                 </h3>
                 <ul className="space-y-4">
                   {marketInsights.map((insight, index) => (
                     <li key={index} className="flex items-start gap-3">
                       <div className="mt-1.5 min-w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                       <span className="text-muted-foreground leading-relaxed">{insight}</span>
                     </li>
                   ))}
                 </ul>
                 
                 {sources && sources.length > 0 && (
                   <div className="mt-8 pt-6 border-t border-border/50">
                     <p className="text-xs font-semibold text-muted-foreground uppercase mb-3 flex items-center gap-1">
                       <Info className="h-3 w-3" /> Data Sources
                     </p>
                     <div className="flex flex-wrap gap-2">
                       {sources.map((source, idx) => (
                         <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md bg-background border border-border text-xs text-muted-foreground">
                           {source}
                         </span>
                       ))}
                     </div>
                   </div>
                 )}
               </div>

               <div className="flex flex-col gap-6">
                 <div>
                   <h3 className="text-lg font-bold text-foreground mb-4">Quick Facts</h3>
                   <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                     <div className="bg-card p-5 rounded-xl shadow-sm border border-border hover:border-primary/20 transition-colors">
                       <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">State</p>
                       <p className="font-medium text-foreground">{cityData.state}</p>
                     </div>
                     <div className="bg-card p-5 rounded-xl shadow-sm border border-border hover:border-primary/20 transition-colors">
                       <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Avg. Cost</p>
                       <p className="font-medium text-foreground">₹{insightData?.avg_cost || cityData.avg_cost}/sq ft</p>
                     </div>
                     <div className="bg-card p-5 rounded-xl shadow-sm border border-border hover:border-primary/20 transition-colors">
                       <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Material Cost</p>
                       <p className="font-medium text-foreground">{insightData?.material_percent || cityData.material_percent}% of total</p>
                     </div>
                     <div className="bg-card p-5 rounded-xl shadow-sm border border-border hover:border-primary/20 transition-colors">
                       <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Labour Cost</p>
                       <p className="font-medium text-foreground">{insightData?.labor_percent || cityData.labor_percent}% of total</p>
                     </div>
                   </div>
                 </div>

                 {insightData?.cost_range && (
                   <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                     <h4 className="text-sm font-semibold text-foreground mb-2">Cost Range Estimate</h4>
                     <p className="text-2xl font-bold text-primary mb-1">{insightData.cost_range}</p>
                     <p className="text-xs text-muted-foreground">Per square foot (approximate)</p>
                   </div>
                 )}
                 
                 <div className="sm:hidden mt-4">
                    <button className="w-full inline-flex justify-center items-center px-4 py-2 border border-border rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary/50 transition-colors">
                      <MessageSquarePlus className="h-4 w-4 mr-2" />
                      Suggest a correction
                    </button>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
