"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Tag, Share2, Printer, ThumbsUp, ThumbsDown, CheckCircle, AlertTriangle, ArrowRight } from "lucide-react";
import { type Guide } from "@/data/guidesData";
import { type TocItem } from "@/lib/guideUtils";
import { cn } from "@/lib/utils";

interface GuideViewerProps {
  guide: Guide;
  content: string;
  toc: TocItem[];
}

export default function GuideViewer({ guide, content, toc }: GuideViewerProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -66% 0px" }
    );

    toc.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [toc]);

  const categoryColor = {
    'Construction': 'bg-blue-50 text-blue-700 border-blue-200',
    'Legal': 'bg-purple-50 text-purple-700 border-purple-200',
    'Finance': 'bg-green-50 text-green-700 border-green-200',
    'Stamp Duty': 'bg-orange-50 text-orange-700 border-orange-200',
  }[guide.category] || 'bg-secondary text-secondary-foreground border-border';

  return (
    <div className="min-h-screen bg-background relative">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Enhanced Hero Section */}
      <div className="relative bg-secondary/30 border-b border-border overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <Link href="/property-guides" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors text-sm font-medium mb-8 group">
            <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Guides
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium mb-6">
              <span className={cn("flex items-center gap-1.5 px-3 py-1 rounded-none border shadow-none", categoryColor)}>
                <Tag className="h-3.5 w-3.5" /> {guide.category}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> {guide.readTime}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> {guide.publishDate}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[1.1] mb-6 tracking-tight">
              {guide.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
              {guide.description}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar: Table of Contents & Share */}
          <aside className="lg:w-1/4 hidden lg:block">
            <div className="sticky top-24 space-y-8">
              {/* TOC */}
              {toc.length > 0 && (
                <div className="bg-card rounded-none border border-border p-6 shadow-none">
                  <h3 className="font-heading font-bold text-foreground mb-4 text-sm uppercase tracking-wider">In this guide</h3>
                  <nav className="space-y-1">
                    {toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={cn(
                          "block text-sm py-1.5 px-3 rounded-none transition-colors border-l-2",
                          activeId === item.id
                            ? "border-primary text-primary font-medium bg-primary/5"
                            : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                        )}
                        style={{ marginLeft: (item.level - 2) * 12 }}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Share Tools */}
              <div className="bg-card rounded-none border border-border p-6 shadow-none">
                <h3 className="font-heading font-bold text-foreground mb-4 text-sm uppercase tracking-wider">Share</h3>
                <div className="flex gap-2">
                  <button className="p-2 rounded-none hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors" title="Share">
                    <Share2 className="h-5 w-5" />
                  </button>
                  <button className="p-2 rounded-none hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors" title="Print">
                    <Printer className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:w-3/4 min-w-0">
            <article className="bg-card rounded-none border border-border shadow-none p-8 md:p-12 overflow-hidden">
              <div 
                className="prose prose-lg max-w-none 
                  prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground prose-headings:scroll-mt-24
                  prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:pb-4 prose-h2:border-b-2 prose-h2:border-primary/10 prose-h2:text-primary
                  prose-h3:text-xl md:prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-accent prose-h3:font-bold
                  prose-p:text-muted-foreground prose-p:leading-relaxed 
                  prose-li:text-muted-foreground prose-li:marker:text-accent
                  prose-strong:text-foreground prose-strong:font-bold
                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline hover:prose-a:text-primary/80
                  prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:bg-accent/5 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-foreground prose-blockquote:font-medium
                  prose-table:border-collapse prose-table:w-full prose-table:my-8
                  prose-th:bg-secondary prose-th:text-foreground prose-th:font-bold prose-th:p-4 prose-th:text-left prose-th:border prose-th:border-border
                  prose-td:p-4 prose-td:border prose-td:border-border prose-td:text-muted-foreground
                  "
                dangerouslySetInnerHTML={{ __html: content }}
              />

              {/* Engagement Section */}
              <div className="mt-16 pt-8 border-t border-border">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-secondary/20 p-6 rounded-none border border-border">
                  <div>
                    <h4 className="font-heading font-bold text-foreground mb-1">Was this guide helpful?</h4>
                    <p className="text-sm text-muted-foreground">Your feedback helps us improve.</p>
                  </div>
                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-none hover:bg-secondary hover:text-foreground text-muted-foreground transition-colors shadow-none">
                      <ThumbsUp className="h-4 w-4" /> Yes
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-none hover:bg-secondary hover:text-foreground text-muted-foreground transition-colors shadow-none">
                      <ThumbsDown className="h-4 w-4" /> No
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Related Tools Footer */}
            <div className="mt-12 bg-primary text-primary-foreground rounded-none p-8 md:p-12 shadow-none shadow-primary/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-none blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-heading font-bold mb-4">Ready to take the next step?</h3>
                <p className="text-primary-foreground/80 mb-8 max-w-2xl leading-relaxed">
                  Use our specialized calculators to estimate costs, taxes, and loan eligibility based on the insights from this guide.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/tools/construction-cost-calculator" className="bg-white text-primary font-medium py-3 px-6 rounded-none shadow-none hover:bg-white/90 active:scale-[0.98] transition-all flex items-center gap-2">
                    Construction Cost Calculator <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/tools/stamp-duty-calculator" className="bg-primary-foreground/10 text-white border border-white/20 font-medium py-3 px-6 rounded-none hover:bg-white/10 active:scale-[0.98] transition-all flex items-center gap-2">
                    Stamp Duty Calculator
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
