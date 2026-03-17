import Link from "next/link";
import { Home, FileText, TrendingUp, Calculator, ArrowRight, Package, DollarSign } from "lucide-react";

export const metadata = {
  title: "Property Tools & Calculators - PropertyInfoIndia",
  description: "Free property tools including construction cost calculator, stamp duty calculator, and home loan EMI planner.",
};

export default function ToolsPage() {
  const tools = [
    {
      id: 'construction',
      name: 'Construction Cost Calculator',
      description: 'Estimate material and labour costs for house construction.',
      icon: Home,
      link: '/tools/construction-cost-calculator',
    },
    {
      id: 'material',
      name: 'Material Estimator',
      description: 'Calculate cement, sand, steel, and bricks required.',
      icon: Package,
      link: '/tools/construction-material-calculator',
    },
    {
      id: 'stampduty',
      name: 'Stamp Duty Calculator',
      description: 'Check government registration charges and stamp duty rates.',
      icon: FileText,
      link: '/tools/stamp-duty-calculator',
    },
    {
      id: 'emi',
      name: 'Home Loan EMI Calculator',
      description: 'Plan your monthly budget and loan repayment schedule.',
      icon: TrendingUp,
      link: '/tools/home-loan-emi-calculator',
    },
    {
      id: 'eligibility',
      name: 'Loan Eligibility',
      description: 'Check how much home loan amount you qualify for.',
      icon: DollarSign,
      link: '/tools/loan-eligibility-calculator',
    },
    {
      id: 'area',
      name: 'Land Area Converter',
      description: 'Convert between sq ft, guntha, acre, hectare, and more.',
      icon: Calculator,
      link: '/tools/land-area-converter',
    },
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Property Calculators</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Essential tools for home buyers, builders, and real estate investors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.id}
                href={tool.link}
                className="group bg-card p-8 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all block ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="bg-secondary w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7 text-primary group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{tool.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm">{tool.description}</p>
                <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
                  Use Calculator <ArrowRight className="h-4 w-4 ml-2" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
