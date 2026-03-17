import Hero from "@/components/home/Hero";
import ToolsSection from "@/components/home/ToolsSection";
import PopularCities from "@/components/home/PopularCities";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <ToolsSection />
      <PopularCities />
    </div>
  );
}
