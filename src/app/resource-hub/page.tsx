import Link from "next/link";
import { ArrowRight, BookOpen, Layers, TrendingUp, Home } from "lucide-react";

export const metadata = {
  title: "Resource Hub - Real Estate Insights & News",
  description: "Stay updated with the latest property trends, construction technologies, and real estate laws in India.",
};

export default function ResourceHubPage() {
  const categories = [
    {
      id: 'construction',
      name: 'Construction',
      description: 'Material costs, technologies, and building tips.',
      icon: Layers,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      id: 'property-laws',
      name: 'Property Laws',
      description: 'RERA updates, land acts, and legal compliance.',
      icon: BookOpen,
      color: 'text-purple-600 bg-purple-50',
    },
    {
      id: 'trends',
      name: 'Real Estate Trends',
      description: 'Market analysis, price trends, and investment hotspots.',
      icon: TrendingUp,
      color: 'text-green-600 bg-green-50',
    },
    {
      id: 'home-loans',
      name: 'Home Loans',
      description: 'Interest rates, eligibility criteria, and banking news.',
      icon: Home,
      color: 'text-orange-600 bg-orange-50',
    },
  ];

  const recentArticles = [
    {
      id: 1,
      title: "Impact of Metro Rail on Property Prices in Pune",
      excerpt: "Analyzing how the new metro lines are affecting real estate values in Hinjewadi and Baner.",
      category: "Trends",
      date: "Feb 28, 2026",
    },
    {
      id: 2,
      title: "New Cement Grading Standards: What You Need to Know",
      excerpt: "Understanding the difference between OPC 43, OPC 53, and PPC cement for home construction.",
      category: "Construction",
      date: "Feb 15, 2026",
    },
    {
      id: 3,
      title: "Capital Gains Tax on Property Sale: 2026 Rules",
      excerpt: "A simplified guide to calculating and saving tax on long-term capital gains from real estate.",
      category: "Laws",
      date: "Jan 10, 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Resource Hub</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Deep dive into the world of real estate with our expert-curated articles and resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="bg-card p-6 rounded-none shadow-none border border-border hover:shadow-none hover:border-primary/20 transition-all cursor-pointer group ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary">
                <div className={`w-12 h-12 rounded-none flex items-center justify-center mb-4 ${cat.color} bg-opacity-10`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{cat.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
              </div>
            );
          })}
        </div>

        <h2 className="text-2xl font-heading font-bold text-foreground mb-8">Recent Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentArticles.map((article) => (
            <article key={article.id} className="bg-card rounded-none shadow-none border border-border overflow-hidden hover:shadow-none hover:border-primary/20 transition-all flex flex-col group">
              <div className="h-48 bg-secondary w-full relative overflow-hidden">
                 {/* Placeholder for article image */}
                 <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-medium bg-secondary/50">
                   <span className="group-hover:scale-105 transition-transform duration-500">Article Image</span>
                 </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded border border-primary/10">
                    {article.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary cursor-pointer transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                  {article.excerpt}
                </p>
                <button className="text-primary font-medium text-sm flex items-center mt-auto group-hover:translate-x-1 transition-transform w-fit">
                  Read Full Article <ArrowRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
