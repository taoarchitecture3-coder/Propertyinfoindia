"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Calculator, Home, Wrench, Package, Info, DollarSign, Users } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { calculateConstructionCost } from '../lib/calculators/construction';
import { CalculatorShell, CalculatorInputs, CalculatorResults } from './calculator/CalculatorShell';
import { ResultCard } from './calculator/ResultCard';
import { Select } from './ui/Select';
import { Input } from './ui/Input';
import { useSession } from '@/components/SessionProvider';
import RecommendationWidget from './RecommendationWidget';

interface ConstructionCostCalculatorProps {
  selectedCity?: string;
}

const ConstructionCostCalculator: React.FC<ConstructionCostCalculatorProps> = ({ selectedCity }) => {
  const { sessionId } = useSession();
  const [city, setCity] = useState(selectedCity || '');
  const [area, setArea] = useState('');
  const [quality, setQuality] = useState<'basic' | 'standard' | 'premium'>('standard');
  const [totalCost, setTotalCost] = useState(0);
  const [labourCost, setLabourCost] = useState(0);
  const [materialCost, setMaterialCost] = useState(0);

  const [cities, setCities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const logTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await fetch('/api/construction-cost', { next: { revalidate: 300 } } as any);
        if (res.ok) {
          const data = await res.json();
          setCities(data.cities || []);
        }
      } catch (error) {
        console.error("Failed to fetch construction data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCities();
  }, []);

  const selectedCityData = cities.find(c => c.city === city);

  useEffect(() => {
    if (selectedCity) {
      setCity(selectedCity);
    }
  }, [selectedCity]);

  useEffect(() => {
    if (city && area && selectedCityData) {
      const areaInSqft = parseFloat(area);
      if (!isNaN(areaInSqft) && areaInSqft > 0) {
        const { totalCost, labourCost, materialCost } = calculateConstructionCost(
          areaInSqft,
          selectedCityData.avg_cost,
          selectedCityData.cost_low,
          selectedCityData.cost_high,
          selectedCityData.labor_percent,
          selectedCityData.material_percent,
          quality
        );

        setTotalCost(totalCost);
        setLabourCost(labourCost);
        setMaterialCost(materialCost);
      } else {
        setTotalCost(0);
        setLabourCost(0);
        setMaterialCost(0);
      }
    } else {
      setTotalCost(0);
      setLabourCost(0);
      setMaterialCost(0);
    }
  }, [city, area, quality, selectedCityData]);

  useEffect(() => {
    if (totalCost > 0 && sessionId) {
      if (logTimeoutRef.current) clearTimeout(logTimeoutRef.current);
      logTimeoutRef.current = setTimeout(() => {
        fetch('/api/log/calculation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_id: sessionId,
            type: 'construction',
            input_json: { city, area, quality },
            result_json: { totalCost, labourCost, materialCost }
          })
        }).catch(err => console.error('Silent log error', err));

        // Intelligence Layer: Track calculator usage
        import('@/lib/intelligence').then(({ trackFunnelStep }) => {
          trackFunnelStep(sessionId, 'calculator_used', { type: 'construction' });
        });
      }, 1000);
    }
    return () => {
      if (logTimeoutRef.current) clearTimeout(logTimeoutRef.current);
    };
  }, [totalCost, sessionId, city, area, quality, labourCost, materialCost]);

  const chartData = [
    { name: 'Material Cost', value: materialCost },
    { name: 'Labour Cost', value: labourCost },
  ];
  const COLORS = ['#201e1d', '#ec3013'];

  return (
    <CalculatorShell
      title="Construction Cost Estimator"
      description="Get a detailed breakdown of material and labour costs for your construction project."
      icon={<Calculator className="h-6 w-6" />}
    >
      <CalculatorInputs>
        <Select
          label="Where is your property located?"
          icon={<Home className="h-5 w-5" />}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={isLoading}
          options={[
            { value: "", label: isLoading ? "Loading cities..." : "Select your city" },
            ...cities.map(c => ({ value: c.city, label: `${c.city}, ${c.state}` }))
          ]}
        />

        <Input
          label="What is the total build area?"
          type="number"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="e.g. 1500"
          icon={<Package className="h-5 w-5" />}
          min={1}
        />

        <Select
          label="Desired construction quality"
          icon={<Wrench className="h-5 w-5" />}
          value={quality}
          onChange={(e) => setQuality(e.target.value as 'basic' | 'standard' | 'premium')}
          options={[
            { value: "basic", label: "Basic (Essential finishes)" },
            { value: "standard", label: "Standard (Good quality materials)" },
            { value: "premium", label: "Premium (High-end finishes)" }
          ]}
        />

        {selectedCityData && (
          <div className="bg-secondary/20 rounded-none p-6 border border-border mt-6">
            <h3 className="font-heading font-bold text-foreground mb-4 flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />
              Market Rates in {city}
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-muted-foreground">Average Rate</span>
                <span className="font-bold text-foreground">₹{selectedCityData.avg_cost.toLocaleString()}/sq ft</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-muted-foreground">Price Range</span>
                <span className="font-medium text-foreground">₹{selectedCityData.cost_low.toLocaleString()} - ₹{selectedCityData.cost_high.toLocaleString()}</span>
              </div>
              <div className="flex gap-0 pt-2 border border-foreground/40">
                <div className="flex-1 p-3 border-r border-foreground/40">
                  <div className="text-[12px] text-muted-foreground font-semibold uppercase tracking-[0.06em]">Labour</div>
                  <div className="text-foreground font-extrabold text-[20px]">{selectedCityData.labor_percent}%</div>
                </div>
                <div className="flex-1 p-3">
                  <div className="text-[12px] text-muted-foreground font-semibold uppercase tracking-[0.06em]">Material</div>
                  <div className="text-foreground font-extrabold text-[20px]">{selectedCityData.material_percent}%</div>
                </div>
              </div>
              
              {/* @ts-ignore - sources might not exist on all entries yet */}
              {selectedCityData.sources && selectedCityData.sources.length > 0 && (
                <div className="pt-3 mt-3 border-t border-border/50">
                  <p className="text-[10px] text-muted-foreground uppercase font-semibold mb-1">Verified Sources</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {/* @ts-ignore */}
                    {selectedCityData.sources.slice(0, 2).map((source, idx) => (
                      <li key={idx} className="line-clamp-1">• {source}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </CalculatorInputs>

      <CalculatorResults>
        {totalCost > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResultCard
                label="Total Cost"
                value={`₹${totalCost.toLocaleString()}`}
                subtext={`For ${area} sq ft built-up area`}
                variant="primary"
                icon={<DollarSign className="h-6 w-6" />}
                className="md:col-span-2"
              />
              <ResultCard
                label="Labour Share"
                value={`₹${labourCost.toLocaleString()}`}
                subtext={`${selectedCityData?.labor_percent}% of total`}
                variant="default"
                icon={<Users className="h-5 w-5" />}
              />
              <ResultCard
                label="Material Share"
                value={`₹${materialCost.toLocaleString()}`}
                subtext={`${selectedCityData?.material_percent}% of total`}
                variant="default"
                icon={<Package className="h-5 w-5" />}
              />
            </div>

            <div className="bg-card border border-border rounded-none p-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `₹${value.toLocaleString()}`}
                    contentStyle={{ backgroundColor: '#201e1d', border: 'none', borderRadius: '0', color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-none p-4 flex gap-3">
              <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80 leading-relaxed">
                <strong>Pro Tip:</strong> This estimate covers "grey structure" and standard finishing. 
                Interior design, furniture, and government approval fees are typically extra. 
                Always keep a 10-15% contingency fund for unexpected expenses.
              </p>
            </div>

            <RecommendationWidget />
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-none border border-dashed border-border">
            <div className="bg-background p-4 rounded-none mb-4 shadow-none">
              <Calculator className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Enter Details to Estimate</h3>
            <p className="text-muted-foreground max-w-xs">
              Select your city and enter the built-up area to get a detailed cost breakdown.
            </p>
          </div>
        )}
      </CalculatorResults>
    </CalculatorShell>
  );
};

export default ConstructionCostCalculator;
