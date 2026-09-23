import Link from "next/link";
import { ArrowLeft, Clock, Calendar, FileText } from "lucide-react";

export const metadata = {
  title: "Stamp Duty & Registration Charges Explained (2026)",
  description: "Understand what stamp duty is, how it is calculated, and current rates across major Indian states.",
};

export default function StampDutyGuide() {
  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/property-guides" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium group">
          <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Guides
        </Link>

        <article className="bg-white rounded-none shadow-none border border-border overflow-hidden">
          {/* Header */}
          <header className="p-8 md:p-12 border-b border-border bg-secondary/10">
            <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground mb-6">
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> 6 min read</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Updated Jan 2026</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight">
              Understanding Stamp Duty & Registration Charges
            </h1>
          </header>

          <div className="p-8 md:p-12 prose prose-lg max-w-none 
            prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground 
            prose-p:text-muted-foreground prose-p:leading-relaxed 
            prose-li:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold">
            
            <p className="lead text-xl text-muted-foreground font-light">
              When buying a property in India, the cost isn't just the price you pay to the builder or seller. You must also pay Stamp Duty and Registration Charges to the state government to make the transaction legal.
            </p>

            <h3>What is Stamp Duty?</h3>
            <p>
              Stamp Duty is a tax levied by state governments on property transactions. It is collected to validate your registration agreement. If you don't pay it, you cannot legally claim ownership of the property in court.
            </p>

            <h3>How is it Calculated?</h3>
            <p>
              Stamp duty is calculated on the <strong>higher</strong> of the two values:
            </p>
            <ol>
              <li><strong>Agreement Value:</strong> The total cost of the property as per the sale deed.</li>
              <li><strong>Ready Reckoner Rate (Circle Rate):</strong> The minimum value of the property fixed by the government for that area.</li>
            </ol>

            <h3>Factors Affecting Stamp Duty Rates</h3>
            <ul>
              <li><strong>Gender of Owner:</strong> Many states (like Delhi, Haryana, Punjab) offer a 1-2% rebate for female owners.</li>
              <li><strong>Location:</strong> Properties within municipal limits often have higher rates than those in Panchayat areas.</li>
              <li><strong>Type of Property:</strong> Commercial properties may attract higher duties than residential ones.</li>
              <li><strong>Age of Property:</strong> Resale properties typically have rates based on current market value, adjusted for depreciation.</li>
            </ul>

            <h3>Current Rates in Major States (Approx.)</h3>
            <div className="not-prose overflow-x-auto my-8 border border-border rounded-none">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-secondary/30 border-b border-border">
                    <th className="p-4 font-heading font-semibold text-foreground">State</th>
                    <th className="p-4 font-heading font-semibold text-foreground">Male</th>
                    <th className="p-4 font-heading font-semibold text-foreground">Female</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-muted-foreground">
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-medium text-foreground">Maharashtra</td>
                    <td className="p-4">7%</td>
                    <td className="p-4">6%</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-medium text-foreground">Karnataka</td>
                    <td className="p-4">5%</td>
                    <td className="p-4">5%</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 font-medium text-foreground">Delhi</td>
                    <td className="p-4">6%</td>
                    <td className="p-4">4%</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-foreground">Tamil Nadu</td>
                    <td className="p-4">7%</td>
                    <td className="p-4">7%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Tax Benefits</h3>
            <p>
              Under <strong>Section 80C</strong> of the Income Tax Act, you can claim a deduction of up to ₹1.5 Lakhs for stamp duty and registration charges paid during the purchase of a new home.
            </p>

            <div className="bg-secondary/30 border border-secondary rounded-none p-8 my-10 not-prose">
              <h4 className="text-xl font-heading font-bold text-foreground mb-3">Check your exact liability</h4>
              <p className="text-muted-foreground mb-6 max-w-2xl">Calculate the exact stamp duty and registration fee for your state and budget.</p>
              <Link href="/tools/stamp-duty-calculator" className="inline-flex items-center justify-center font-medium bg-primary text-primary-foreground px-6 py-3 rounded-none hover:bg-primary/90 transition-colors shadow-none">
                Calculate Charges
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
