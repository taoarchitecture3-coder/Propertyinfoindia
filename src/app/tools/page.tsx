import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Property Tools & Calculators - PropertyInfoIndia",
  description: "Free property tools including construction cost calculator, stamp duty calculator, and home loan EMI planner.",
};

export default function ToolsPage() {
  const tools = [
    {
      number: '01',
      name: 'Construction Cost Calculator',
      description: 'Estimate material and labour costs for house construction.',
      link: '/tools/construction-cost-calculator',
    },
    {
      number: '02',
      name: 'Material Estimator',
      description: 'Calculate cement, sand, steel, and bricks required.',
      link: '/tools/construction-material-calculator',
    },
    {
      number: '03',
      name: 'Stamp Duty Calculator',
      description: 'Check government registration charges and stamp duty rates.',
      link: '/tools/stamp-duty-calculator',
    },
    {
      number: '04',
      name: 'Home Loan EMI Calculator',
      description: 'Plan your monthly budget and loan repayment schedule.',
      link: '/tools/home-loan-emi-calculator',
    },
    {
      number: '05',
      name: 'Loan Eligibility',
      description: 'Check how much home loan amount you qualify for.',
      link: '/tools/loan-eligibility-calculator',
    },
    {
      number: '06',
      name: 'Land Area Converter',
      description: 'Convert between sq ft, guntha, acre, hectare, and more.',
      link: '/tools/land-area-converter',
    },
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-5 sm:px-[5vw] lg:px-[72px]">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-12 border-b-[2px] border-foreground/40 pb-6">
          <p className="text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground mb-3">6 Tools Available</p>
          <h1 className="text-[40px] md:text-[50px] font-heading font-extrabold text-foreground tracking-tight">Property Calculators</h1>
          <p className="text-[17px] text-muted-foreground mt-3 max-w-2xl">
            Essential tools for home buyers, builders, and real estate investors.
          </p>
        </div>

        {/* Ledger rows */}
        <div className="border-t border-foreground/40">
          {/* Header row */}
          <div className="hidden md:grid grid-cols-12 py-3 border-b-[2px] border-foreground/40 text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Tool</div>
            <div className="col-span-5">Description</div>
            <div className="col-span-2 text-right">Action</div>
          </div>
          {tools.map((tool) => (
            <Link
              key={tool.number}
              href={tool.link}
              className="ledger-row py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-0 items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="col-span-1 text-[13px] font-mono text-muted-foreground">{tool.number}</div>
              <div className="col-span-4 text-[17px] font-bold text-foreground group-hover:text-primary transition-colors">{tool.name}</div>
              <div className="col-span-5 text-[15px] text-muted-foreground">{tool.description}</div>
              <div className="col-span-2 flex items-center justify-end text-[13px] font-bold text-primary group-hover:translate-x-1 transition-transform">
                Open <ArrowRight className="h-4 w-4 ml-2" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
