import ConstructionCostCalculator from '@/components/ConstructionCostCalculator';

export const metadata = {
  title: "Construction Cost Calculator - PropertyInfoIndia",
  description: "Estimate house construction cost per square foot in India. Calculate material and labour expenses.",
};

export default function ConstructionCostCalculatorPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">Construction Cost Calculator</h1>
        <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
          <ConstructionCostCalculator />
        </div>
      </div>
    </div>
  );
}
