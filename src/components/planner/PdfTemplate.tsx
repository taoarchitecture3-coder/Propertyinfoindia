import React, { forwardRef } from 'react';
import type { ProjectProfile, GeneratedPlan, Severity, Priority } from '@/lib/types/planner';
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  Clock,
  IndianRupee,
  Shield,
  XCircle,
  BadgeCheck,
} from 'lucide-react';

interface PdfTemplateProps {
  profile: Partial<ProjectProfile>;
  plan: GeneratedPlan | null;
}

const PdfTemplate = forwardRef<HTMLDivElement, PdfTemplateProps>(({ profile, plan }, ref) => {
  if (!plan) return null;

  const formatCurrency = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  const priorityStyles: Record<Priority, string> = {
    high: 'bg-red-50 border-red-200 text-red-800',
    medium: 'bg-amber-50 border-amber-200 text-amber-800',
    low: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const severityIcon: Record<Severity, React.ReactNode> = {
    critical: <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />,
    info: <Info className="h-5 w-5 text-blue-500 shrink-0" />,
  };

  const severityStyle: Record<Severity, string> = {
    critical: 'bg-red-50 border-red-200',
    warning: 'bg-amber-50 border-amber-200',
    info: 'bg-blue-50 border-blue-200',
  };

  return (
    <div
      ref={ref}
      // Fixed width (794px is roughly A4 width at 96dpi) and high contrast for PDF rendering
      className="bg-background text-foreground absolute top-[-9999px] left-[-9999px] p-10 font-sans"
      style={{ width: '794px' }}
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-green-50 text-green-700 text-xs font-medium mb-3 border border-green-200">
              <BadgeCheck className="h-3 w-3" />
              Official Output
            </div>
            <h1 className="text-4xl font-heading font-bold text-foreground mb-1">Project Roadmap</h1>
            <p className="text-muted-foreground text-lg">Prepared for {profile.city}, {profile.state}</p>
          </div>
          <div className="text-right text-sm">
            <p className="font-heading font-bold text-primary text-xl tracking-tight">PropertyInfoIndia</p>
            <p className="text-muted-foreground">{new Date().toLocaleDateString('en-IN')}</p>
          </div>
        </div>
      </div>

      {/* Stage & Timeline Banner */}
      <div className="bg-primary text-primary-foreground rounded-none p-6 mb-6 flex items-center justify-between gap-4 shadow-none shadow-primary/10">
        <div>
          <p className="text-primary-foreground/70 text-xs font-medium uppercase tracking-wider mb-1">Current Stage</p>
          <h3 className="text-2xl font-heading font-bold">{plan.stage}</h3>
        </div>
        <div className="flex items-center gap-3 bg-white/10 rounded-none px-5 py-3 border border-white/5">
          <Clock className="h-5 w-5 text-primary-foreground/80" />
          <div>
            <p className="text-xs text-primary-foreground/70">Estimated Timeline</p>
            <p className="font-bold">{plan.estimatedTimeline}</p>
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="bg-card rounded-none border border-border p-6 mb-6 shadow-none">
        <h3 className="text-lg font-heading font-bold text-foreground mb-5 flex items-center gap-2">
          <IndianRupee className="h-5 w-5 text-primary" />
          Cost Projections
        </h3>

        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="bg-secondary/30 rounded-none p-4 text-center">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Conservative</p>
            <p className="text-xl font-bold text-foreground">{formatCurrency(plan.costBreakdown.totalEstimate.low)}</p>
          </div>
          <div className="bg-primary/5 rounded-none p-4 text-center border-2 border-primary/20">
            <p className="text-[10px] text-primary uppercase tracking-wider font-semibold mb-1">Most Likely</p>
            <p className="text-xl font-bold text-primary">{formatCurrency(plan.costBreakdown.totalEstimate.avg)}</p>
          </div>
          <div className="bg-secondary/30 rounded-none p-4 text-center">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Premium Estimate</p>
            <p className="text-xl font-bold text-foreground">{formatCurrency(plan.costBreakdown.totalEstimate.high)}</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 text-sm">
          <div className="bg-secondary/20 border border-border border-dashed rounded-none p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Construction</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.constructionCost.avg)}</p>
          </div>
          <div className="bg-secondary/20 border border-border border-dashed rounded-none p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Stamp Duty</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.stampDuty)}</p>
          </div>
          <div className="bg-secondary/20 border border-border border-dashed rounded-none p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Registration</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.registrationFee)}</p>
          </div>
          <div className="bg-secondary/20 border border-border border-dashed rounded-none p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Contingency (15%)</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.contingency)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 items-start">
        {/* Next Steps */}
        <div className="bg-card rounded-none border border-border p-5 shadow-none min-h-[440px]">
          <h3 className="text-lg font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            Your Next Steps
          </h3>
          <div className="space-y-4">
            {plan.nextSteps.map((step, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-none bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1 pb-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="font-bold text-foreground text-sm leading-tight">{step.title}</h4>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-snug">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Avoid Mistakes & Risks */}
        <div className="space-y-6">
          <div className="bg-card rounded-none border border-border p-5 shadow-none">
            <h3 className="text-lg font-heading font-bold text-foreground mb-3 flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-500" />
              Common Trap To Avoid
            </h3>
            {plan.commonMistakes[0] && (
              <div className="bg-red-50/50 border border-red-100 rounded-none p-4">
                <h4 className="font-bold text-red-900 mb-1 text-sm">{plan.commonMistakes[0].title}</h4>
                <p className="text-xs text-red-800/80 mb-2 leading-relaxed">{plan.commonMistakes[0].description}</p>
                <div className="flex items-start gap-1.5 bg-red-100/50 rounded-none p-2.5">
                  <AlertTriangle className="h-3 w-3 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-red-700 font-medium leading-tight">{plan.commonMistakes[0].consequence}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-card rounded-none border border-border p-5 shadow-none">
            <h3 className="text-lg font-heading font-bold text-foreground mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-amber-500" />
              Risk Factors to Watch
            </h3>
            <div className="space-y-2.5">
              {plan.risks.slice(0, 3).map((risk, idx) => (
                <div key={idx} className={`flex items-start gap-2.5 p-3 rounded-none border ${severityStyle[risk.severity]}`}>
                  {severityIcon[risk.severity]}
                  <div>
                    <h4 className="font-bold text-foreground text-xs">{risk.title}</h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">{risk.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Branding */}
      <div className="mt-8 text-center text-[10px] text-muted-foreground border-t border-border pt-4">
        Detailed plan generated by PropertyInfoIndia | Values are estimates and subject to market fluctuations.
      </div>
    </div>
  );
});

PdfTemplate.displayName = "PdfTemplate";

export { PdfTemplate };
