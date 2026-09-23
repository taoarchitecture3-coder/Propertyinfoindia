"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, BookOpen, ArrowRight, Home, FileText, TrendingUp, Shield, Grid, Filter } from "lucide-react";
import { Guide } from "@/data/guidesData";

interface GuideListProps {
  guides: Guide[];
}

export default function GuideList({ guides }: GuideListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(guides.map((g) => g.category)));

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          guide.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? guide.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const getIcon = (category: string) => {
    switch (category) {
      case 'Construction': return Home;
      case 'Legal': return Shield;
      case 'Finance': return TrendingUp;
      case 'Stamp Duty': return FileText;
      default: return BookOpen;
    }
  };

  return (
    <div className="space-y-12">
      {/* Search and Filter Section */}
      <div className="bg-white rounded-none shadow-none border border-border p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
        
        {/* Search Bar */}
        <div className="relative w-full md:w-96 group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-accent/20 rounded-none blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative flex items-center bg-white rounded-none border border-input focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <div className="pl-3 text-muted-foreground">
              <Search className="h-5 w-5" />
            </div>
            <input 
              type="text" 
              placeholder="Search guides..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 bg-transparent outline-none text-foreground placeholder:text-muted-foreground/70 font-medium rounded-none"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-end">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-none text-sm font-medium transition-colors border ${
              selectedCategory === null 
                ? "bg-primary text-primary-foreground border-primary shadow-none" 
                : "bg-white text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-none text-sm font-medium transition-colors border ${
                selectedCategory === category 
                  ? "bg-primary text-primary-foreground border-primary shadow-none" 
                  : "bg-white text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-muted-foreground px-1">
        <span>Showing {filteredGuides.length} guides</span>
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery("")} 
            className="text-accent hover:underline"
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGuides.map((guide) => {
            const Icon = getIcon(guide.category);
            return (
              <Link key={guide.slug} href={`/property-guides/${guide.slug}`} className="group bg-white rounded-none shadow-none border border-border overflow-hidden hover:shadow-none hover:border-primary/30 transition-all flex flex-col h-full ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary">
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-none bg-secondary text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-medium px-3 py-1 bg-secondary/50 text-muted-foreground rounded-none border border-border/50">
                      {guide.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {guide.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-3 flex-1 text-sm leading-relaxed">
                    {guide.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                    <span className="text-xs text-muted-foreground font-medium">{guide.readTime}</span>
                    <span className="text-primary font-medium text-sm flex items-center group-hover:translate-x-1 transition-transform">
                      Read Guide <ArrowRight className="h-4 w-4 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-secondary/20 rounded-none border border-dashed border-border">
          <div className="bg-white p-4 rounded-none inline-flex mb-4 shadow-none">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-heading font-semibold text-foreground mb-2">No guides found</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            We couldn't find any guides matching "{searchQuery}". Try different keywords or browse by category.
          </p>
          <button 
            onClick={() => {setSearchQuery(""); setSelectedCategory(null);}}
            className="mt-6 btn-primary inline-flex"
          >
            View All Guides
          </button>
        </div>
      )}
    </div>
  );
}
