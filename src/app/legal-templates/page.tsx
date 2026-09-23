import Link from "next/link";
import { ArrowRight, FileText, Download, Shield } from "lucide-react";

export const metadata = {
  title: "Free Legal Templates - PropertyInfoIndia",
  description: "Download verified legal templates for Rental Agreements, Sale Deeds, and more.",
};

export default function LegalTemplatesPage() {
  const templates = [
    {
      id: 'rental-agreement',
      title: 'Rental Agreement',
      description: 'Standard rental agreement format for residential properties. Includes security deposit and maintenance clauses.',
      format: 'Word / PDF',
      link: '/legal-templates/rental-agreement-template',
    },
    {
      id: 'sale-agreement',
      title: 'Property Sale Agreement',
      description: 'Agreement to Sale format (Bana Khat) for property transactions. Essential before final registration.',
      format: 'Word / PDF',
      link: '/legal-templates/property-sale-agreement-template',
    },
    {
      id: 'nda',
      title: 'Non-Disclosure Agreement',
      description: 'Protect confidential information during property negotiations or business deals.',
      format: 'Word / PDF',
      link: '#', // Placeholder
    },
    {
      id: 'gift-deed',
      title: 'Gift Deed Format',
      description: 'Legal format for transferring property as a gift to family members without monetary consideration.',
      format: 'Word / PDF',
      link: '#', // Placeholder
    },
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-secondary text-secondary-foreground border border-border text-sm font-medium mb-4">
            <Shield className="h-4 w-4" />
            Verified Legal Formats
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Legal Templates</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Save on legal fees with our professionally drafted templates. Download, edit, and print.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div key={template.id} className="bg-card p-8 rounded-none shadow-none border border-border flex flex-col h-full hover:shadow-none hover:border-primary/20 transition-all group">
              <div className="bg-secondary w-12 h-12 rounded-none flex items-center justify-center mb-6">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              
              <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{template.title}</h3>
              <p className="text-muted-foreground mb-6 flex-1 leading-relaxed text-sm">{template.description}</p>
              
              <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                <span className="text-xs font-semibold bg-secondary px-2 py-1 rounded text-muted-foreground border border-border">{template.format}</span>
                <Link href={template.link} className="text-primary font-medium text-sm flex items-center hover:text-primary/80 transition-colors">
                  <Download className="h-4 w-4 mr-2" /> Download
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
