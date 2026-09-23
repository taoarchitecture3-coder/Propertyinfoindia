'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Maximize2, Wallet, Layers, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { usePlannerStore } from '@/lib/projectPlannerStore';
import { Select } from '@/components/ui/Select';
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { Input } from '@/components/ui/Input';
import type { BudgetRange, QualityTier } from '@/lib/types/planner';

export default function StepProjectDetails() {
  const { profile, updateProfile, nextStep, prevStep } = usePlannerStore();

  const [cities, setCities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Local form state (commit to store on Next)
  const [city, setCity] = useState(profile.city || '');
  const [state, setState] = useState(profile.state || '');
  const [plotSize, setPlotSize] = useState(profile.plotSize?.toString() || '');
  const [budget, setBudget] = useState<BudgetRange>(profile.budget || '20-40L');
  const [floors, setFloors] = useState(profile.floors?.toString() || '1');
  const [quality, setQuality] = useState<QualityTier>(profile.quality || 'standard');

  const showFloors = profile.goal === 'build' || profile.goal === 'renovate';

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await fetch('/api/construction-cost');
        if (res.ok) {
          const data = await res.json();
          setCities(data.cities || []);
        }
      } catch (error) {
        console.error('Failed to fetch cities', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCities();
  }, []);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCity = e.target.value;
    setCity(selectedCity);
    const matched = cities.find((c: any) => c.city === selectedCity);
    if (matched) setState(matched.state);
  };

  const isValid = city && plotSize && parseFloat(plotSize) > 0;

  const handleNext = () => {
    updateProfile({
      city,
      state,
      plotSize: parseFloat(plotSize),
      budget,
      floors: parseInt(floors) || 1,
      quality,
    });
    nextStep();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
          Tell us about your project
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          The more details you share, the more accurate your plan will be.
        </p>
      </div>

      <div className="bg-card rounded-none border border-border p-6 md:p-8 shadow-none space-y-6">
        {/* City */}
        <SearchableSelect
          label="City"
          icon={<MapPin className="h-5 w-5" />}
          value={city}
          onChange={handleCityChange as any}
          disabled={isLoading}
          placeholder={isLoading ? 'Loading cities...' : 'Search for a city'}
          options={cities.map((c: any) => ({ value: c.city, label: `${c.city}, ${c.state}` }))}
        />

        {/* Plot Size */}
        <Input
          label="Plot / Built-up area (sq ft)"
          type="number"
          value={plotSize}
          onChange={(e) => setPlotSize(e.target.value)}
          placeholder="e.g. 1200"
          icon={<Maximize2 className="h-5 w-5" />}
          min={100}
        />

        {/* Budget */}
        <Select
          label="Budget range"
          icon={<Wallet className="h-5 w-5" />}
          value={budget}
          onChange={(e) => setBudget(e.target.value as BudgetRange)}
          options={[
            { value: '10-20L', label: '₹10 – ₹20 Lakhs' },
            { value: '20-40L', label: '₹20 – ₹40 Lakhs' },
            { value: '40-70L', label: '₹40 – ₹70 Lakhs' },
            { value: '70L-1Cr', label: '₹70 Lakhs – ₹1 Crore' },
            { value: '1Cr+', label: 'Above ₹1 Crore' },
          ]}
        />

        {/* Floors — only for build/renovate */}
        {showFloors && (
          <Select
            label="Number of floors"
            icon={<Layers className="h-5 w-5" />}
            value={floors}
            onChange={(e) => setFloors(e.target.value)}
            options={[
              { value: '1', label: 'Ground floor only (G)' },
              { value: '2', label: 'G + 1 floor' },
              { value: '3', label: 'G + 2 floors' },
              { value: '4', label: 'G + 3 floors' },
            ]}
          />
        )}

        {/* Quality */}
        <Select
          label="Construction quality"
          icon={<Sparkles className="h-5 w-5" />}
          value={quality}
          onChange={(e) => setQuality(e.target.value as QualityTier)}
          options={[
            { value: 'basic', label: 'Basic — Essential finishes, functional' },
            { value: 'standard', label: 'Standard — Good quality materials & finishes' },
            { value: 'premium', label: 'Premium — High-end, imported finishes' },
          ]}
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={prevStep}
          className="btn-secondary px-6 py-3 text-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!isValid}
          className={`btn-primary px-8 py-3 text-sm ${!isValid ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Generate My Plan
          <ArrowRight className="h-4 w-4 ml-2" />
        </button>
      </div>
    </div>
  );
}
