"use client";

import { useState } from "react";
import { Home, FileText, TrendingUp, Package } from "lucide-react";
import ConstructionCostCalculator from "../ConstructionCostCalculator";
import StampDutyCalculator from "../StampDutyCalculator";
import EMICalculator from "../EMICalculator";
import ConstructionMaterialCalculator from "../ConstructionMaterialCalculator";

export default function ToolsSection() {
  const [activeTab, setActiveTab] = useState('construction');

  const tabs = [
    {
      id: 'construction',
      name: 'Construction Cost',
      icon: Home,
      description: 'Estimate building costs per sq ft'
    },
    {
      id: 'material',
      name: 'Material Estimator',
      icon: Package,
      description: 'Calculate cement & steel'
    },
    {
      id: 'stampduty',
      name: 'Stamp Duty',
      icon: FileText,
      description: 'Check registration charges'
    },
    {
      id: 'emi',
      name: 'Home Loan EMI',
      icon: TrendingUp,
      description: 'Plan your monthly payments'
    }
  ];

  return (
    <section id="calculators" className="py-12 px-4 sm:px-6 lg:px-8 bg-background relative">
      <div className="max-w-7xl mx-auto">
        {/* Custom Tabs */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mb-12 flex-wrap">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative group flex items-center p-4 rounded-xl transition-all duration-200 border text-left min-w-[240px] flex-1
                  ${isActive 
                    ? 'bg-secondary border-primary/20 shadow-sm ring-1 ring-primary/20' 
                    : 'bg-card border-border hover:border-primary/20 hover:shadow-sm'
                  }`}
              >
                <div className={`p-3 rounded-lg mr-4 transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground group-hover:text-primary'}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className={`font-heading font-bold ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>{tab.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{tab.description}</div>
                </div>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-secondary border-b border-r border-primary/20 rotate-45 translate-y-1/2 md:block hidden"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Calculator Container */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl shadow-sm border border-border p-4 md:p-8 min-h-[400px] transition-all">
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
