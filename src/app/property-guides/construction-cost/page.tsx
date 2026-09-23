import Link from "next/link";
import { ArrowLeft, Clock, Calendar, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Complete Guide to House Construction Costs in India (2026)",
  description: "Learn how to estimate construction costs, breakdown of material expenses, and tips to save money while building your dream home.",
};

export default function ConstructionCostGuide() {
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
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> 8 min read</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Updated Feb 2026</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight">
              Complete Guide to House Construction Costs in India
            </h1>
          </header>

          <div className="p-8 md:p-12 prose prose-lg max-w-none 
            prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground 
            prose-p:text-muted-foreground prose-p:leading-relaxed 
            prose-li:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold">
            
            <p className="lead text-xl text-muted-foreground font-light">
              Building a home is a dream for many, but without proper financial planning, costs can spiral out of control. This guide breaks down the expenses involved in constructing a house in India in 2026.
            </p>

            <h3>1. Average Construction Rates</h3>
            <p>
              As of 2026, the average construction cost for a residential house varies significantly by city and quality of materials:
            </p>
            <ul>
              <li><strong>Basic Quality:</strong> ₹1,500 - ₹1,800 per sq ft</li>
              <li><strong>Standard Quality:</strong> ₹1,800 - ₹2,400 per sq ft</li>
              <li><strong>Premium Quality:</strong> ₹2,500 - ₹3,500+ per sq ft</li>
            </ul>

            <h3>2. Cost Breakdown</h3>
            <p>Typically, the total cost is distributed as follows:</p>
            <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
              <div className="bg-secondary/20 p-6 rounded-none border border-border">
                <h4 className="font-heading font-bold text-foreground mb-3">Material Cost (60-70%)</h4>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex justify-between"><span>Cement & Steel</span> <span className="font-medium text-foreground">25%</span></li>
                  <li className="flex justify-between"><span>Bricks & Sand</span> <span className="font-medium text-foreground">15%</span></li>
                  <li className="flex justify-between"><span>Flooring & Tiles</span> <span className="font-medium text-foreground">10%</span></li>
                  <li className="flex justify-between"><span>Electrical & Plumbing</span> <span className="font-medium text-foreground">10%</span></li>
                </ul>
              </div>
              <div className="bg-secondary/20 p-6 rounded-none border border-border">
                <h4 className="font-heading font-bold text-foreground mb-3">Labour Cost (30-40%)</h4>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex justify-between"><span>Masonry</span> <span className="font-medium text-foreground">15%</span></li>
                  <li className="flex justify-between"><span>Excavation</span> <span className="font-medium text-foreground">5%</span></li>
                  <li className="flex justify-between"><span>Plumbing & Electrical</span> <span className="font-medium text-foreground">5%</span></li>
                  <li className="flex justify-between"><span>Painting & Finishing</span> <span className="font-medium text-foreground">5%</span></li>
                </ul>
              </div>
            </div>

            <h3>3. Hidden Costs to Watch Out For</h3>
            <ul>
              <li><strong>Approval Fees:</strong> Municipal corporation approvals can cost ₹50,000 to ₹2 Lakhs depending on the city.</li>
              <li><strong>Architect Fees:</strong> Usually 3-5% of the total project cost.</li>
              <li><strong>Compound Wall:</strong> Often calculated separately from the main built-up area.</li>
              <li><strong>Borewell/Sump:</strong> Essential for water supply, costing ₹1-2 Lakhs.</li>
            </ul>

            <h3>4. Tips to Reduce Construction Cost</h3>
            <ul>
              <li><strong>Simple Design:</strong> Complex elevations with curves and cuts increase labour and material waste.</li>
              <li><strong>Local Materials:</strong> Sourcing bricks and stones locally saves transport costs.</li>
              <li><strong>Bulk Buying:</strong> Purchase cement and steel in bulk during off-season prices.</li>
              <li><strong>Contractor Selection:</strong> Compare quotes from at least 3 contractors.</li>
            </ul>

            <div className="bg-primary text-primary-foreground rounded-none p-8 my-10 not-prose shadow-none shadow-primary/20">
              <h4 className="text-xl font-heading font-bold mb-3">Ready to estimate your budget?</h4>
              <p className="text-primary-foreground/80 mb-6 max-w-2xl">Use our free calculator to get a detailed cost estimate for your specific city and area.</p>
              <Link href="/tools/construction-cost-calculator" className="inline-flex items-center justify-center font-medium bg-white text-primary px-6 py-3 rounded-none hover:bg-white/90 transition-colors shadow-none">
                Calculate Now
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
