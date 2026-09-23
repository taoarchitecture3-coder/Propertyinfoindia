"use client";

import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRightLeft, Maximize, Ruler } from 'lucide-react';
import { CalculatorShell, CalculatorInputs, CalculatorResults } from './calculator/CalculatorShell';
import { ResultCard } from './calculator/ResultCard';
import { Input } from './ui/Input';
import { Select } from './ui/Select';

const LandAreaConverter: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('sqft');
  const [toUnit, setToUnit] = useState<string>('acre');
  const [result, setResult] = useState<number | null>(null);

  // Conversion factors to Square Feet
  const conversionRates: { [key: string]: number } = {
    sqft: 1,
    sqmeter: 10.7639,
    sqyard: 9,
    acre: 43560,
    hectare: 107639,
    guntha: 1089, // Common in Maharashtra
    ground: 2400, // Common in Tamil Nadu
    cent: 435.56, // Common in Kerala/Tamil Nadu
    bigha: 27000, // Varies by state, using a standard average
    biswa: 1350,  // Varies
  };

  const unitOptions = [
    { value: 'sqft', label: 'Square Feet (sq ft)' },
    { value: 'sqmeter', label: 'Square Meter (sq m)' },
    { value: 'sqyard', label: 'Square Yard (sq yd)' },
    { value: 'acre', label: 'Acre' },
    { value: 'hectare', label: 'Hectare' },
    { value: 'guntha', label: 'Guntha' },
    { value: 'ground', label: 'Ground' },
    { value: 'cent', label: 'Cent' },
    { value: 'bigha', label: 'Bigha' },
    { value: 'biswa', label: 'Biswa' },
  ];

  const calculateConversion = () => {
    const val = parseFloat(inputValue);
    if (!isNaN(val) && val >= 0) {
      // Convert to sqft first
      const valInSqft = val * conversionRates[fromUnit];
      // Convert from sqft to target unit
      const finalVal = valInSqft / conversionRates[toUnit];
      setResult(finalVal);
    } else {
      setResult(null);
    }
  };

  useEffect(() => {
    calculateConversion();
  }, [inputValue, fromUnit, toUnit]);

  return (
    <CalculatorShell
      title="Land Area Converter"
      description="Convert between different land measurement units used in India."
      icon={<Maximize className="h-6 w-6" />}
    >
      <CalculatorInputs>
        <Input
          label="Enter Value"
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="e.g. 1000"
          icon={<Calculator className="h-5 w-5" />}
          min={0}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <Select
            label="From Unit"
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            options={unitOptions}
            icon={<Ruler className="h-5 w-5" />}
          />
          
          <div className="hidden md:flex justify-center items-center pb-3 text-muted-foreground">
             <ArrowRightLeft className="h-5 w-5" />
          </div>

          <Select
            label="To Unit"
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            options={unitOptions}
            icon={<Ruler className="h-5 w-5" />}
          />
        </div>
      </CalculatorInputs>

      <CalculatorResults>
        {result !== null && inputValue ? (
          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground rounded-none p-8 shadow-none text-center">
              <p className="text-primary-foreground/70 text-sm font-medium mb-1 uppercase tracking-wider">Converted Value</p>
              <div className="text-4xl font-heading font-bold tracking-tight mb-2">
                {result < 0.0001 ? result.toExponential(4) : result.toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </div>
              <p className="text-primary-foreground/80 font-medium text-lg">
                {unitOptions.find(u => u.value === toUnit)?.label}
              </p>
            </div>

            <div className="bg-card border border-border rounded-none p-6 shadow-none">
              <h4 className="font-heading font-bold text-foreground mb-4">Equivalent in other units</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {unitOptions.filter(u => u.value !== toUnit && u.value !== fromUnit).slice(0, 6).map(u => {
                   const valInSqft = parseFloat(inputValue) * conversionRates[fromUnit];
                   const valInTarget = valInSqft / conversionRates[u.value];
                   return (
                     <div key={u.value} className="flex justify-between items-center p-3 bg-secondary/30 rounded-none border border-border">
                       <span className="text-sm text-muted-foreground font-medium">{u.label.split('(')[0]}</span>
                       <span className="font-bold text-foreground">
                         {valInTarget < 0.01 ? valInTarget.toExponential(2) : valInTarget.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                       </span>
                     </div>
                   );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-none border border-dashed border-border">
            <div className="bg-background p-4 rounded-none mb-4 shadow-none">
              <ArrowRightLeft className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Enter Value to Convert</h3>
            <p className="text-muted-foreground max-w-xs">
              Enter a value and select units to see the conversion result.
            </p>
          </div>
        )}
      </CalculatorResults>
    </CalculatorShell>
  );
};

export default LandAreaConverter;
