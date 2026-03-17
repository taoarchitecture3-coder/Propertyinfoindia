import LegalDocumentGenerator from '@/components/legal/LegalDocumentGenerator';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Gift Deed Format Maharashtra - Free Generator",
  description: "Create a Gift Deed for property in Maharashtra. Includes stamp duty calculator and registration checklist.",
};

export default function GiftDeedMaharashtraPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Gift Deed Format Maharashtra
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Generate a legally valid Gift Deed for property transfer in Maharashtra.
          </p>
        </div>
        
        <LegalDocumentGenerator initialDocType="gift" initialState="maharashtra" />
      </div>
    </div>
  );
}
