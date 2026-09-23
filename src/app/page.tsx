import Hero from "@/components/home/Hero";
import PlannerCTA from "@/components/home/PlannerCTA";
import ToolsSection from "@/components/home/ToolsSection";
import PopularCities from "@/components/home/PopularCities";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <PlannerCTA />
      <ToolsSection />
      <PopularCities />
    </div>
  );
}
