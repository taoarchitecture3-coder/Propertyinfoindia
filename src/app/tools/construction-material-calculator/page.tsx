import ConstructionMaterialCalculator from '@/components/ConstructionMaterialCalculator';

export const metadata = {
  title: "Construction Material Calculator - PropertyInfoIndia",
  description: "Calculate quantity of cement, sand, steel, and bricks required for house construction.",
};

export default function MaterialCalculatorPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">Construction Material Calculator</h1>
        <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
          <ConstructionMaterialCalculator />
        </div>
      </div>
    </div>
  );
}
