import { supabase } from "@/lib/supabase";
import CitySearch from "@/components/CitySearch";

export const revalidate = 86400; // ISR cache for 24 hours

export const metadata = {
  title: "Construction Costs by City - PropertyInfoIndia",
  description: "Find current construction rates, labour charges, and material costs for top Indian cities.",
};

export default async function CitiesPage() {
  const { data: citiesData } = await supabase
    .from('construction_cost')
    .select('city, state, cost_low, cost_high, cost_avg, material_percent, labor_percent')
    .order('city');

  const cities = citiesData?.map(city => ({
    ...city,
    avg_cost: city.cost_avg
  })) || [];

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Construction Rates by City</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore detailed cost breakdowns, labour charges, and material estimates for major Indian cities.
          </p>
        </div>

        <CitySearch cities={cities || []} />
      </div>
    </div>
  );
}
