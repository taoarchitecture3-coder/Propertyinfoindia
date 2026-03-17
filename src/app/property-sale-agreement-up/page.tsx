import LegalDocumentGenerator from '@/components/legal/LegalDocumentGenerator';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Property Sale Agreement UP - Free Generator",
  description: "Create a Property Sale Agreement for Uttar Pradesh. Includes stamp duty calculator and registration checklist.",
};

export default function SaleAgreementUPPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Property Sale Agreement Uttar Pradesh
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Generate a legally valid Property Sale Agreement for Uttar Pradesh.
          </p>
        </div>
        
        <LegalDocumentGenerator initialDocType="sale" initialState="uttarpradesh" />
      </div>
    </div>
  );
}
