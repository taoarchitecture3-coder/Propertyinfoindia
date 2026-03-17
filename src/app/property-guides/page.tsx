import { guides } from "@/data/guidesData";
import GuideList from "@/components/guides/GuideList";

export const metadata = {
  title: "Property Guides - Expert Real Estate Advice",
  description: "Comprehensive guides on house construction, property registration, legal documentation, and home loans in India.",
};

export default function PropertyGuidesPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
            Property <span className="text-accent">Guides</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Expert advice, legal templates, and detailed walkthroughs to help you navigate your real estate journey with confidence.
          </p>
        </div>

        <GuideList guides={guides} />
      </div>
    </div>
  );
}
