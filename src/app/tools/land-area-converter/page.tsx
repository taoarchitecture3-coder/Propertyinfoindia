import LandAreaConverter from '@/components/LandAreaConverter';

export const metadata = {
  title: "Land Area Converter - PropertyInfoIndia",
  description: "Convert land area units like Guntha, Acre, Hectare, Square Feet, and Square Yard.",
};

export default function LandAreaConverterPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">Land Area Converter</h1>
        <div className="bg-card rounded-none shadow-none border border-border p-6 md:p-8">
          <LandAreaConverter />
        </div>
      </div>
    </div>
  );
}
