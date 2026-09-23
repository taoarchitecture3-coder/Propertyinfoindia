"use client";

import { useState } from "react";
import ConstructionCostCalculator from "../ConstructionCostCalculator";
import StampDutyCalculator from "../StampDutyCalculator";
import EMICalculator from "../EMICalculator";
import ConstructionMaterialCalculator from "../ConstructionMaterialCalculator";

export default function ToolsSection() {
  const [activeTab, setActiveTab] = useState('construction');

  const tabs = [
    { id: 'construction', number: '01', name: 'Construction Cost', description: 'Estimate building costs per sq ft' },
    { id: 'material', number: '02', name: 'Material Estimator', description: 'Calculate cement & steel' },
    { id: 'stampduty', number: '03', name: 'Stamp Duty', description: 'Check registration charges' },
    { id: 'emi', number: '04', name: 'Home Loan EMI', description: 'Plan monthly payments' },
  ];

  return (
    <section id="calculators" className="py-20 px-5 sm:px-[5vw] lg:px-[72px] bg-background">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-10 border-b-[2px] border-foreground/40 pb-6">
          <p className="text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground mb-3">4 Calculators</p>
          <h2 className="text-[30px] md:text-[40px] font-heading font-extrabold text-foreground tracking-tight">Property Tools</h2>
        </div>

        {/* Ledger-tab layout: vertical tabs + calculator */}
        <div className="flex flex-col lg:flex-row border border-foreground/40">
          {/* Vertical tab list */}
          <div className="lg:w-[240px] border-b lg:border-b-0 lg:border-r border-foreground/40 bg-card">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left p-4 border-b border-foreground/20 last:border-b-0 transition-colors cursor-pointer
                    ${isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-foreground/5 text-foreground'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-[13px] font-mono ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{tab.number}</span>
                    <div>
                      <div className="font-bold text-[15px]">{tab.name}</div>
                      <div className={`text-[12px] mt-0.5 ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{tab.description}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Calculator panel */}
          <div className="flex-1 p-6 md:p-8 min-h-[400px]">
            {activeTab === 'construction' && <ConstructionCostCalculator />}
            {activeTab === 'material' && <ConstructionMaterialCalculator />}
            {activeTab === 'stampduty' && <StampDutyCalculator />}
            {activeTab === 'emi' && <EMICalculator />}
          </div>
        </div>
      </div>
    </section>
  );
}
