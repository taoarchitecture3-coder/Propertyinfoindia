import EMICalculator from '@/components/EMICalculator';

export const metadata = {
  title: "Home Loan EMI Calculator - PropertyInfoIndia",
  description: "Plan your home loan repayment with accurate monthly EMI calculations.",
};

export default function EMICalculatorPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">Home Loan EMI Calculator</h1>
        <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
          <EMICalculator />
        </div>
      </div>
    </div>
  );
}
