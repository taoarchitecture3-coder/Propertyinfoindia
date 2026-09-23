'use client';

import React from 'react';
import { Building2, ShoppingBag, ShieldCheck, Hammer, ArrowRight } from 'lucide-react';
import { usePlannerStore } from '@/lib/projectPlannerStore';
import type { ProjectGoal } from '@/lib/types/planner';

const GOALS: { id: ProjectGoal; title: string; subtitle: string; description: string; icon: React.ElementType }[] = [
  {
    id: 'build',
    title: 'Build a Home',
    subtitle: 'I have land, I want to construct',
    description: 'Get a structured plan with cost estimates, approval timelines, contractor selection guidance, and material planning.',
    icon: Building2,
  },
  {
    id: 'buy',
    title: 'Buy a Property',
    subtitle: 'I want to purchase a ready/under-construction property',
    description: 'Know the total cost, legal checks, financing options, and key steps to protect your investment.',
    icon: ShoppingBag,
  },
  {
    id: 'verify',
    title: 'Verify a Property',
    subtitle: 'I need to check documents & legality',
    description: 'Get a verification checklist, understand what to check, and avoid common property fraud traps.',
    icon: ShieldCheck,
  },
  {
    id: 'renovate',
    title: 'Renovate / Remodel',
    subtitle: 'I want to upgrade my existing property',
    description: 'Understand costs, permissions needed, and the right sequence to avoid expensive mistakes.',
    icon: Hammer,
  },
];

export default function StepGoalSelection() {
  const { updateProfile, nextStep } = usePlannerStore();

  const handleSelect = (goal: ProjectGoal) => {
    updateProfile({ goal });
    nextStep();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
          What do you want to do?
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          We&apos;ll create a step-by-step plan tailored to your specific situation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GOALS.map((goal) => {
          const Icon = goal.icon;
          return (
            <button
              key={goal.id}
              onClick={() => handleSelect(goal.id)}
              className="group relative text-left p-6 rounded-none border border-border bg-card 
                         hover:border-primary/30 hover:shadow-none hover:shadow-primary/5
                         transition-all duration-300 cursor-pointer
                         focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-none bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-bold text-foreground mb-1">{goal.title}</h3>
                  <p className="text-sm text-accent font-medium mb-2">{goal.subtitle}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{goal.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 mt-1 shrink-0" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
