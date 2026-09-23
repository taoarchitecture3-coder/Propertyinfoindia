'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  Clock,
  IndianRupee,
  Shield,
  XCircle,
  Lightbulb,
  BadgeCheck,
} from 'lucide-react';
import { usePlannerStore } from '@/lib/projectPlannerStore';
import { generateProjectPlan } from '@/lib/planEngine';
import type { ProjectProfile, Priority, Severity } from '@/lib/types/planner';

export default function StepProjectPlan() {
  const { profile, plan, setPlan, setIsGenerating, isGenerating, nextStep, prevStep } = usePlannerStore();
  const [cityData, setCityData] = useState<any>(null);
  const [stampDutyData, setStampDutyData] = useState<any>(null);

  // Fetch data & generate plan on mount
  useEffect(() => {
    const generate = async () => {
      setIsGenerating(true);

      try {
        // Fetch city-specific data
        const [costRes, stampRes] = await Promise.all([
          fetch('/api/construction-cost'),
          fetch('/api/stamp-duty'),
        ]);

        let matchedCity = null;
        let matchedStamp = null;

        if (costRes.ok) {
          const data = await costRes.json();
          const cities = data.cities || [];
          matchedCity = cities.find((c: any) => c.city === profile.city);
          setCityData(matchedCity);
        }

        if (stampRes.ok) {
          const data = await stampRes.json();
          // stamp duty API might return states array or single state
          const states = data.states || data || [];
          if (Array.isArray(states)) {
            matchedStamp = states.find((s: any) => s.state === profile.state);
          }
          setStampDutyData(matchedStamp);
        }

        // Generate plan
        const generatedPlan = generateProjectPlan(
          profile as ProjectProfile,
          matchedCity
            ? {
                city: matchedCity.city,
                state: matchedCity.state,
                cost_low: matchedCity.cost_low,
                cost_high: matchedCity.cost_high,
                avg_cost: matchedCity.avg_cost,
                labor_percent: matchedCity.labor_percent,
                material_percent: matchedCity.material_percent,
              }
            : null,
          matchedStamp
        );

        setPlan(generatedPlan);
      } catch (err) {
        console.error('Plan generation failed:', err);
      } finally {
        setIsGenerating(false);
      }
    };

    if (!plan) {
      generate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isGenerating || !plan) {
    return (
      <div className="w-full max-w-3xl mx-auto text-center py-20">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-none bg-primary/10 mb-6 animate-pulse">
          <Lightbulb className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Generating your plan...</h2>
        <p className="text-muted-foreground">Analysing {profile.city} market data, costs, and regulatory requirements.</p>

        {/* Skeleton loader */}
        <div className="mt-10 space-y-4 max-w-lg mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-secondary/50 rounded-none animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
          ))}
        </div>
      </div>
    );
  }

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
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-green-50 text-green-700 text-sm font-medium mb-4 border border-green-200">
          <CheckCircle2 className="h-4 w-4" />
          Plan generated for {profile.city}
        </div>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
          Your Project Plan
        </h2>
        <p className="text-muted-foreground text-lg">{plan.stageDescription}</p>
      </div>

      {/* Stage & Timeline Banner */}
      <div className="bg-primary text-primary-foreground rounded-none p-6 md:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-primary-foreground/70 text-sm font-medium uppercase tracking-wider mb-1">Current Stage</p>
          <h3 className="text-2xl font-heading font-bold">{plan.stage}</h3>
        </div>
        <div className="flex items-center gap-3 bg-white/10 rounded-none px-5 py-3">
          <Clock className="h-5 w-5 text-primary-foreground/80" />
          <div>
            <p className="text-xs text-primary-foreground/70">Estimated Timeline</p>
            <p className="font-bold">{plan.estimatedTimeline}</p>
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="bg-card rounded-none border border-border p-6 md:p-8 mb-8">
        <h3 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-2">
          <IndianRupee className="h-5 w-5 text-accent" />
          Estimated Cost Breakdown
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-secondary/30 rounded-none p-5 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Conservative</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(plan.costBreakdown.totalEstimate.low)}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatCurrency(plan.costBreakdown.perSqFt.low)}/sq ft</p>
          </div>
          <div className="bg-primary/5 rounded-none p-5 text-center border-2 border-primary/20">
            <p className="text-xs text-primary uppercase tracking-wider font-semibold mb-1">Most Likely</p>
            <p className="text-2xl font-bold text-primary">{formatCurrency(plan.costBreakdown.totalEstimate.avg)}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatCurrency(plan.costBreakdown.perSqFt.avg)}/sq ft</p>
          </div>
          <div className="bg-secondary/30 rounded-none p-5 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Premium Estimate</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(plan.costBreakdown.totalEstimate.high)}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatCurrency(plan.costBreakdown.perSqFt.high)}/sq ft</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="bg-secondary/20 rounded-none p-3 text-center">
            <p className="text-xs text-muted-foreground">Construction</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.constructionCost.avg)}</p>
          </div>
          <div className="bg-secondary/20 rounded-none p-3 text-center">
            <p className="text-xs text-muted-foreground">Stamp Duty</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.stampDuty)}</p>
          </div>
          <div className="bg-secondary/20 rounded-none p-3 text-center">
            <p className="text-xs text-muted-foreground">Registration</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.registrationFee)}</p>
          </div>
          <div className="bg-secondary/20 rounded-none p-3 text-center">
            <p className="text-xs text-muted-foreground">Contingency (15%)</p>
            <p className="font-bold text-foreground">{formatCurrency(plan.costBreakdown.contingency)}</p>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-card rounded-none border border-border p-6 md:p-8 mb-8">
        <h3 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          Your Next Steps
        </h3>

        <div className="space-y-4">
          {plan.nextSteps.map((step, idx) => (
            <div key={idx} className="flex gap-4 items-start">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-none bg-primary/10 flex items-center justify-center text-primary text-sm font-bold shrink-0">
                  {idx + 1}
                </div>
                {idx < plan.nextSteps.length - 1 && <div className="w-px h-full bg-border mt-1 min-h-[20px]" />}
              </div>
              <div className="pb-4 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-foreground">{step.title}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded-none border font-semibold uppercase ${priorityStyles[step.priority]}`}>
                    {step.priority}
                  </span>
                  {step.timelineWeeks && (
                    <span className="text-[10px] px-2 py-0.5 rounded-none bg-secondary text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {step.timelineWeeks}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Common Mistakes */}
      <div className="bg-card rounded-none border border-border p-6 md:p-8 mb-8">
        <h3 className="text-xl font-heading font-bold text-foreground mb-2 flex items-center gap-2">
          <XCircle className="h-5 w-5 text-red-500" />
          What People Usually Do Wrong
        </h3>
        <p className="text-sm text-muted-foreground mb-6">Avoid these common mistakes that cost people lakhs.</p>

        <div className="space-y-4">
          {plan.commonMistakes.map((mistake, idx) => (
            <div key={idx} className="bg-red-50/50 border border-red-100 rounded-none p-5">
              <h4 className="font-bold text-red-900 mb-1">{mistake.title}</h4>
              <p className="text-sm text-red-800/80 mb-2">{mistake.description}</p>
              <div className="flex items-start gap-2 bg-red-100/50 rounded-none p-3">
                <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-xs text-red-700 font-medium">{mistake.consequence}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risks */}
      <div className="bg-card rounded-none border border-border p-6 md:p-8 mb-8">
        <h3 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-2">
          <Shield className="h-5 w-5 text-amber-500" />
          Risk Factors to Watch
        </h3>

        <div className="space-y-3">
          {plan.risks.map((risk, idx) => (
            <div key={idx} className={`flex items-start gap-3 p-4 rounded-none border ${severityStyle[risk.severity]}`}>
              {severityIcon[risk.severity]}
              <div>
                <h4 className="font-bold text-foreground text-sm">{risk.title}</h4>
                <p className="text-sm text-muted-foreground mt-0.5">{risk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Confidence Notes */}
      <div className="bg-green-50/50 border border-green-200 rounded-none p-6 md:p-8 mb-8">
        <h3 className="text-lg font-heading font-bold text-green-900 mb-4 flex items-center gap-2">
          <BadgeCheck className="h-5 w-5 text-green-600" />
          How We Calculated This
        </h3>
        <div className="space-y-3">
          {plan.confidenceNotes.map((note, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-green-800">{note.text}</p>
                {note.source && (
                  <p className="text-[11px] text-green-600 mt-0.5 italic">{note.source}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="btn-secondary px-6 py-3 text-sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Edit Details
        </button>
        <button onClick={nextStep} className="btn-primary px-8 py-3 text-sm">
          See Architect Recommendations
          <ArrowRight className="h-4 w-4 ml-2" />
        </button>
      </div>
    </div>
  );
}
