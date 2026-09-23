import LoanEligibilityCalculator from '@/components/LoanEligibilityCalculator';

export const metadata = {
  title: "Home Loan Eligibility Calculator - PropertyInfoIndia",
  description: "Check your home loan eligibility based on monthly income and current EMIs.",
};

export default function LoanEligibilityPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">Home Loan Eligibility Calculator</h1>
        <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
          <LoanEligibilityCalculator />
        </div>
      </div>
    </div>
  );
}
