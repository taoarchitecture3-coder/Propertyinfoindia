'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const STEPS = [
  {
    number: '01',
    title: 'Tell Us Your Goal',
    description: 'Build, buy, verify, or renovate — pick your path and enter basic project details.',
  },
  {
    number: '02',
    title: 'Get Your Plan',
    description: 'Receive a structured action plan with cost estimates, next steps, risks, and timelines.',
  },
  {
    number: '03',
    title: 'Take Action',
    description: 'Get matched with architects, save your plan, and take the first step with confidence.',
  },
];

export default function PlannerCTA() {
  return (
    <section className="py-20 px-5 sm:px-[5vw] lg:px-[72px] bg-background">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-14 border-b-[2px] border-foreground/40 pb-6">
          <p className="text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground mb-3">How It Works</p>
          <h2 className="text-[30px] md:text-[40px] font-heading font-extrabold text-foreground tracking-tight leading-[1.1]">
            From confusion to clarity in 2 minutes
          </h2>
        </div>

        {/* Numbered Feature Rows */}
        <div className="mb-14">
          {STEPS.map((step) => (
            <div key={step.number} className="ledger-row py-6 flex items-start gap-6">
              <div className="flex items-center gap-3 shrink-0">
                <span className="block w-[10px] h-[10px] bg-primary"></span>
                <span className="text-[15px] font-mono font-bold text-muted-foreground">{step.number}</span>
              </div>
              <div>
                <h3 className="text-[19px] font-heading font-extrabold text-foreground mb-1">{step.title}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed max-w-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-baseline gap-6">
          <Link href="/start" className="btn-primary text-[15px]">
            Start Planning Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
          <span className="text-[13px] text-muted-foreground uppercase tracking-[0.06em] font-semibold">Free — No signup required — 2 minutes</span>
        </div>
      </div>
    </section>
  );
}
