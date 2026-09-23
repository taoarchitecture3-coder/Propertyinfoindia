import StampDutyCalculator from '@/components/StampDutyCalculator';

export const metadata = {
  title: "Stamp Duty Calculator - PropertyInfoIndia",
  description: "Calculate stamp duty and registration charges for property in various Indian states.",
};

export default function StampDutyCalculatorPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">Stamp Duty & Registration Calculator</h1>
        <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
          <StampDutyCalculator />
        </div>
      </div>
    </div>
  );
}
