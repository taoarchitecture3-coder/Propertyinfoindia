import LegalDocumentGenerator from '@/components/legal/LegalDocumentGenerator';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Legal Document Generator - Create Legal Documents Online",
  description: "Generate Gift Deed, Sale Agreement, Rental Agreement, and NDA documents online. Includes stamp duty calculator and registration checklists.",
};

export default function LegalDocumentGeneratorPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Free Legal Document Generator
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Create professional legal documents like Sale Agreements, Gift Deeds, and Rental Agreements in minutes.
            Get instant stamp duty estimates and registration checklists.
          </p>
        </div>
        
        <LegalDocumentGenerator />
      </div>
    </div>
  );
}
