import React, { useState, useEffect, useRef } from 'react';
import { CalculatorForm } from '@/components/calculator/CalculatorForm';
import { ResultsPanel } from '@/components/calculator/ResultsPanel';
import constructionData from '../../data/constructionData.json';
import { QualityType, CalculationResult } from './types';

interface ConstructionCostCalculatorProps {
  initialCity?: string;
}

export const ConstructionCostCalculator: React.FC<ConstructionCostCalculatorProps> = ({ initialCity }) => {
  // State
  const [city, setCity] = useState(initialCity || '');
  const [area, setArea] = useState('');
  const [quality, setQuality] = useState<QualityType>('standard');
  const [floors, setFloors] = useState('1');
  const [includeGST, setIncludeGST] = useState(false);
  const [includeInteriors, setIncludeInteriors] = useState(false);

  // Update city when initialCity changes (e.g. from hero search)
  useEffect(() => {
    if (initialCity) {
      setCity(initialCity);
    }
  }, [initialCity]);

  // Calculation State
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [hasCalculatedOnce, setHasCalculatedOnce] = useState(false);

  // Debounce timer
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Effect: Calculate on change
  useEffect(() => {
    if (!city || !area) {
      setResult(null);
      return;
    }

    // Clear existing timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Show calculating state immediately if we have enough data
    if (parseFloat(area) > 0) {
      setIsCalculating(true);
    }

    // Debounce calculation
    debounceTimer.current = setTimeout(() => {
      calculateCost();
    }, 600); // 600ms debounce for "thinking" feel

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [city, area, quality, floors, includeGST, includeInteriors]);

  const calculateCost = () => {
    const cityData = constructionData.cities.find(
      c => c.city.toLowerCase() === city.toLowerCase()
    );

    if (!cityData) {
      setIsCalculating(false);
      return;
    }

    const areaVal = parseFloat(area);
    if (isNaN(areaVal) || areaVal <= 0) {
      setIsCalculating(false);
      return;
    }

    // Base Rate Logic
    let baseRate = cityData.avg_cost;
    if (quality === 'economical') baseRate = cityData.cost_low;
    if (quality === 'premium') baseRate = cityData.cost_high;

    // Interior Cost (Add-on)
    // Approx rates: Economical +300, Standard +600, Premium +1000
    let interiorRate = 0;
    if (includeInteriors) {
      if (quality === 'economical') interiorRate = 400;
      else if (quality === 'standard') interiorRate = 800;
      else if (quality === 'premium') interiorRate = 1400;
    }

    // Floor Multiplier (Simple logic: slightly higher structure cost per floor, but let's keep it simple for MVP)
    // Actually, usually higher floors might be slightly cheaper per sq ft due to shared foundation, but structure gets heavier.
    // Let's assume the rate is constant per sq ft for simplicity as per common calculators.
    
    let totalRate = baseRate + interiorRate;
    
    // GST (18% on construction service, typically)
    // If it's a contract, GST applies. If self-managed, maybe less. Let's apply flat 18% if checked.
    if (includeGST) {
      totalRate *= 1.18;
    }

    const totalCost = Math.round(areaVal * totalRate);
    
    // Breakdown
    // Material & Labour percentages from data apply to the BASE construction cost (excluding GST/Interiors mostly, but let's distribute)
    // To be simple: Material + Labour = Base Construction. 
    // Interiors = Other. 
    // GST = Other.
    
    const baseConstructionCost = areaVal * baseRate;
    const materialCost = Math.round(baseConstructionCost * (cityData.material_percent / 100));
    const labourCost = Math.round(baseConstructionCost * (cityData.labor_percent / 100));
    
    const otherCost = totalCost - materialCost - labourCost;

    setResult({
      totalCost,
      materialCost,
      labourCost,
      otherCost,
      area: areaVal,
      ratePerSqFt: Math.round(totalRate),
      quality,
      city: cityData.city,
      includesGST: includeGST,
      includesInteriors: includeInteriors
    });

    setIsCalculating(false);
    setHasCalculatedOnce(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Calculator Form - Left Side (Desktop) */}
      <div className="lg:col-span-5 w-full">
        <CalculatorForm 
          city={city}
          setCity={setCity}
          area={area}
          setArea={setArea}
          quality={quality}
          setQuality={setQuality}
          floors={floors}
          setFloors={setFloors}
          includeGST={includeGST}
          setIncludeGST={setIncludeGST}
          includeInteriors={includeInteriors}
          setIncludeInteriors={setIncludeInteriors}
          cities={constructionData.cities}
        />
      </div>

      {/* Results Panel - Right Side (Desktop) */}
      <div className="lg:col-span-7 w-full sticky top-24">
        <ResultsPanel 
          result={result} 
          isCalculating={isCalculating}
          hasCalculatedOnce={hasCalculatedOnce}
        />
      </div>
    </div>
  );
};
