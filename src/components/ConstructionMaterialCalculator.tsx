"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Calculator, Package, CheckCircle, Info, Layers, MapPin, IndianRupee, Loader2 } from 'lucide-react';
import { CalculatorShell, CalculatorInputs, CalculatorResults } from './calculator/CalculatorShell';
import { ResultCard } from './calculator/ResultCard';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { calculateMaterials as calculateMaterialsLogic } from '../lib/calculators/materials';
import { useSession } from '@/components/SessionProvider';
import RecommendationWidget from './RecommendationWidget';

interface ConstructionMaterialCalculatorProps {
  // Empty interface or add props if needed in future
}

const ConstructionMaterialCalculator: React.FC<ConstructionMaterialCalculatorProps> = () => {
  const { sessionId } = useSession();
  const [area, setArea] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [materials, setMaterials] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [materialPrices, setMaterialPrices] = useState<any>(null);
  const [cities, setCities] = useState<any[]>([]);
  const [isCitiesLoading, setIsCitiesLoading] = useState(true);
  const logTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await fetch('/api/construction-cost', { next: { revalidate: 300 } } as any);
        if (res.ok) {
          const data = await res.json();
          setCities(data.cities ? data.cities.sort((a: any, b: any) => a.city.localeCompare(b.city)) : []);
        }
      } catch (error) {
        console.error("Failed to fetch construction data", error);
      } finally {
        setIsCitiesLoading(false);
      }
    };
    fetchCities();
  }, []);

  // Fetch material prices when city changes
  useEffect(() => {
    const fetchPrices = async () => {
      if (!city || !cities.length) {
        setMaterialPrices(null);
        return;
      }

      const cityData = cities.find(c => c.city === city);
      if (!cityData) return;

      setIsLoading(true);
      try {
        const res = await fetch(`/api/material-prices/${encodeURIComponent(cityData.state)}`, { next: { revalidate: 300 } } as any);
        if (res.ok) {
          const data = await res.json();
          setMaterialPrices(data);
        } else {
          console.error("Failed to fetch material prices");
          setMaterialPrices(null);
        }
      } catch (error) {
        console.error("Error fetching prices:", error);
        setMaterialPrices(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrices();
  }, [city, cities]);

  // Standard material consumption per 1000 sq ft (approximate)
  const calculateMaterials = () => {
    const areaVal = parseFloat(area);
    if (!isNaN(areaVal) && areaVal > 0) {
      let stateName = '';
      if (city && cities.length) {
        const cityData = cities.find(c => c.city === city);
        if (cityData) {
          stateName = cityData.state;
        }
      }

      const result = calculateMaterialsLogic(areaVal, stateName, materialPrices);
      setMaterials(result);
    } else {
      setMaterials(null);
    }
  };

  useEffect(() => {
    calculateMaterials();
  }, [area, city, materialPrices, cities]);

  useEffect(() => {
    if (materials && sessionId) {
      if (logTimeoutRef.current) clearTimeout(logTimeoutRef.current);
      logTimeoutRef.current = setTimeout(() => {
        fetch('/api/log/calculation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_id: sessionId,
            type: 'material',
            input_json: { area, city, materialPrices },
            result_json: materials
          })
        }).catch(err => console.error('Silent log error', err));

        // Intelligence Layer: Track calculator usage
        import('@/lib/intelligence').then(({ trackFunnelStep }) => {
          trackFunnelStep(sessionId, 'calculator_used', { type: 'material' });
        });
      }, 1000);
    }
    return () => {
      if (logTimeoutRef.current) clearTimeout(logTimeoutRef.current);
    };
  }, [materials, sessionId, area, city, materialPrices]);

  return (
    <CalculatorShell
      title="Material Estimator"
      description="Calculate required quantities and estimated costs of construction materials."
      icon={<Package className="h-6 w-6" />}
    >
      <CalculatorInputs>
        <Select
          label="Select City (for accurate pricing)"
          icon={<MapPin className="h-5 w-5" />}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={isCitiesLoading}
          options={[
            { value: "", label: isCitiesLoading ? "Loading cities..." : "Select your city" },
            ...cities.map(c => ({ value: c.city, label: c.city, subtext: c.state }))
          ]}
        />

        <Input
          label="Built-up Area"
          type="number"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="e.g. 1000"
          icon={<Calculator className="h-5 w-5" />}
          helperText="Enter the total slab area to estimate material quantities."
          min={1}
        />
        
        <div className="bg-blue-50 border border-blue-100 rounded-none p-4 flex gap-3 mt-4">
          <Info className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Note:</strong> These estimates are for standard residential construction (Ground Floor) using RCC frame structure. 
            {materials?.state && ` Prices are based on ${materials.state} market averages.`}
          </p>
        </div>
      </CalculatorInputs>

      <CalculatorResults>
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-12">
            <Loader2 className="h-8 w-8 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground">Fetching latest market rates...</p>
          </div>
        ) : materials ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <h3 className="font-heading font-bold text-foreground">Required Materials</h3>
              </div>
              {materials.state && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-none font-medium">
                  Prices for {materials.state}
                </span>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <ResultCard 
                 label="Cement"
                 value={materials.cement.qty.toLocaleString()}
                 subtext={materials.cement.cost > 0 ? `Est: ₹${materials.cement.cost.toLocaleString()}` : "Bags (50kg)"}
                 icon={<Layers className="h-5 w-5" />}
                 className={materials.cement.cost > 0 ? "border-l-4 border-l-primary" : ""}
               />
               <ResultCard 
                 label="Steel"
                 value={materials.steel.qty.toLocaleString()}
                 subtext={materials.steel.cost > 0 ? `Est: ₹${materials.steel.cost.toLocaleString()}` : "Kilograms (kg)"}
                 icon={<Layers className="h-5 w-5" />}
                 className={materials.steel.cost > 0 ? "border-l-4 border-l-primary" : ""}
               />
               <ResultCard 
                 label="Sand"
                 value={materials.sand.qty.toLocaleString()}
                 subtext={materials.sand.cost > 0 ? `Est: ₹${materials.sand.cost.toLocaleString()}` : "Cubic Feet (cft)"}
                 icon={<Layers className="h-5 w-5" />}
               />
               <ResultCard 
                 label="Aggregate"
                 value={materials.aggregate.qty.toLocaleString()}
                 subtext={materials.aggregate.cost > 0 ? `Est: ₹${materials.aggregate.cost.toLocaleString()}` : "Cubic Feet (cft)"}
                 icon={<Layers className="h-5 w-5" />}
               />
               <ResultCard 
                 label="Bricks"
                 value={materials.bricks.qty.toLocaleString()}
                 subtext={materials.bricks.cost > 0 ? `Est: ₹${materials.bricks.cost.toLocaleString()}` : "Pieces"}
                 icon={<Layers className="h-5 w-5" />}
               />
               <ResultCard 
                 label="Paint"
                 value={materials.paint.qty.toLocaleString()}
                 subtext={materials.paint.cost > 0 ? `Est: ₹${materials.paint.cost.toLocaleString()}` : "Litres"}
                 icon={<Layers className="h-5 w-5" />}
               />
            </div>

            {materials.state && materialPrices && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-none text-xs text-yellow-800 flex items-start gap-2">
                 <IndianRupee className="h-4 w-4 shrink-0 mt-0.5" />
                 <p>
                   Cost estimates are approximate based on {materials.state} state averages (Cement: ₹{materialPrices.cement_bag}/bag, Steel: ₹{materialPrices.steel_per_kg}/kg). Actual market rates may vary.
                 </p>
              </div>
            )}

            <RecommendationWidget />
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-none border border-dashed border-border">
            <div className="bg-background p-4 rounded-none mb-4 shadow-none">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Enter Details to Estimate</h3>
            <p className="text-muted-foreground max-w-xs">
              Select your city and built-up area to get a material breakdown with cost estimates.
            </p>
          </div>
        )}
      </CalculatorResults>
    </CalculatorShell>
  );
};

export default ConstructionMaterialCalculator;
