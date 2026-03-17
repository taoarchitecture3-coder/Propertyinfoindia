import LegalDocumentGenerator from '@/components/legal/LegalDocumentGenerator';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Rental Agreement Format Delhi - Free Generator",
  description: "Create a Rental Agreement for property in Delhi. Includes stamp duty calculator and registration checklist.",
};

export default function RentalAgreementDelhiPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Rental Agreement Format Delhi
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Generate a legally valid Rental Agreement for property in Delhi.
          </p>
        </div>
        
        <LegalDocumentGenerator initialDocType="rent" initialState="delhi" />
      </div>
    </div>
  );
}
