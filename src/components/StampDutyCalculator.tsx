"use client";

import React, { useState, useEffect } from 'react';
import { FileText, Home, Users, Calculator, Info, CheckCircle, MapPin } from 'lucide-react';
import stampDutyData from '../data/stampDutyData.json';
import { CalculatorShell, CalculatorInputs, CalculatorResults } from './calculator/CalculatorShell';
import { ResultCard } from './calculator/ResultCard';
import { Input } from './ui/Input';
import { Select } from './ui/Select';

interface StampDutyCalculatorProps {
  selectedState?: string;
}

const StampDutyCalculator: React.FC<StampDutyCalculatorProps> = ({ selectedState }) => {
  const [state, setState] = useState(selectedState || '');
  const [propertyValue, setPropertyValue] = useState('');
  const [gender, setGender] = useState('male');
  const [stampDuty, setStampDuty] = useState(0);
  const [registrationFee, setRegistrationFee] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  const states = stampDutyData.states;
  const selectedStateData = states.find(s => s.state === state);

  useEffect(() => {
    if (state && propertyValue && selectedStateData) {
      const value = parseFloat(propertyValue);
      if (!isNaN(value) && value > 0) {
        // Calculate stamp duty
        const stampDutyRate = (gender === 'female' || gender === 'joint') ? selectedStateData.stampDutyFemale : selectedStateData.stampDutyMale;
        const stampDutyAmount = (value * stampDutyRate) / 100;

        // Calculate registration fee
        const regFeeAmount = (value * selectedStateData.registrationFee) / 100;
        const cappedRegFee = Math.min(regFeeAmount, selectedStateData.registrationFeeCap);

        setStampDuty(Math.round(stampDutyAmount));
        setRegistrationFee(Math.round(cappedRegFee));
        setTotalCost(Math.round(stampDutyAmount + cappedRegFee));
      }
    } else {
      setStampDuty(0);
      setRegistrationFee(0);
      setTotalCost(0);
    }
  }, [state, propertyValue, gender, selectedStateData]);

  return (
    <CalculatorShell
      title="Stamp Duty & Registration"
      description="Calculate government charges for property registration across different states in India."
      icon={<FileText className="h-6 w-6" />}
    >
      <CalculatorInputs>
        <Select
          label="Select State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          options={[
            { value: "", label: "Choose a state" },
            ...states.map(s => ({ value: s.state, label: s.state }))
          ]}
          icon={<MapPin className="h-5 w-5" />}
        />

        <Input
          label="Property Market Value (₹)"
          type="number"
          value={propertyValue}
          onChange={(e) => setPropertyValue(e.target.value)}
          placeholder="e.g. 5000000"
          icon={<Calculator className="h-5 w-5" />}
          min={1}
        />

        <Select
          label="Owner's Gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female (Often lower rates)" },
            { value: "joint", label: "Joint (Male + Female)" }
          ]}
          icon={<Users className="h-5 w-5" />}
        />

        {selectedStateData && (
          <div className="bg-secondary/20 rounded-xl p-6 border border-border mt-6">
            <h3 className="font-heading font-bold text-foreground mb-4 flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />
              Current Rates in {state}
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className={`p-3 rounded-lg border ${gender === 'male' ? 'bg-card border-primary/20 shadow-sm' : 'bg-secondary/50 border-transparent opacity-60'}`}>
                  <div className="text-xs text-muted-foreground uppercase font-semibold mb-1">Male Rate</div>
                  <div className="text-xl font-bold text-foreground">{selectedStateData.stampDutyMale}%</div>
                </div>
                <div className={`p-3 rounded-lg border ${(gender === 'female' || gender === 'joint') ? 'bg-card border-primary/20 shadow-sm' : 'bg-secondary/50 border-transparent opacity-60'}`}>
                  <div className="text-xs text-muted-foreground uppercase font-semibold mb-1">Female / Joint Rate</div>
                  <div className="text-xl font-bold text-foreground">{selectedStateData.stampDutyFemale}%</div>
                </div>
              </div>
              
              <div className="bg-card p-3 rounded-lg border border-border">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-foreground">Registration Fee</span>
                  <span className="font-bold text-foreground">{selectedStateData.registrationFee}%</span>
                </div>
                <p className="text-xs text-muted-foreground">Max Cap: ₹{selectedStateData.registrationFeeCap.toLocaleString()}</p>
              </div>

              <div className="flex items-start gap-2 text-xs text-muted-foreground mt-2">
                <CheckCircle className="h-3 w-3 text-primary mt-0.5" />
                <p>Rates updated for current financial year</p>
              </div>
              {state === 'Odisha' && (
                <div className="flex items-start gap-2 text-xs text-muted-foreground mt-1">
                  <Info className="h-3 w-3 text-primary mt-0.5" />
                  <p>Odisha: Women/Joint owners get 1% stamp duty concession (4% vs 5%).</p>
                </div>
              )}
            </div>
          </div>
        )}
      </CalculatorInputs>

      <CalculatorResults>
        {totalCost > 0 ? (
          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground rounded-xl p-8 shadow-md relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
               
               <h3 className="text-lg font-medium text-primary-foreground/70 mb-6 relative z-10">Total Government Charges</h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                 <div className="border-r border-primary-foreground/20 pr-8">
                   <p className="text-sm text-primary-foreground/70 mb-1">Total Payable</p>
                   <p className="text-4xl font-heading font-bold tracking-tight">₹{totalCost.toLocaleString()}</p>
                   <p className="text-xs text-primary-foreground/50 mt-2">Excluding legal/agent fees</p>
                 </div>
                 
                 <div className="space-y-4">
                   <div>
                     <div className="flex justify-between text-sm mb-1">
                       <span className="text-primary-foreground/70">Stamp Duty</span>
                       <span className="font-bold">₹{stampDuty.toLocaleString()}</span>
                     </div>
                     <div className="w-full bg-primary-foreground/20 rounded-full h-1.5">
                       <div className="bg-white h-full rounded-full" style={{ width: `${(stampDuty / totalCost) * 100}%` }}></div>
                     </div>
                   </div>
                   
                   <div>
                     <div className="flex justify-between text-sm mb-1">
                       <span className="text-primary-foreground/70">Registration</span>
                       <span className="font-bold">₹{registrationFee.toLocaleString()}</span>
                     </div>
                     <div className="w-full bg-primary-foreground/20 rounded-full h-1.5">
                       <div className="bg-accent h-full rounded-full" style={{ width: `${(registrationFee / totalCost) * 100}%` }}></div>
                     </div>
                   </div>
                 </div>
               </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <h4 className="font-heading font-bold text-foreground mb-4">Detailed Breakdown</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Property Market Value</span>
                  <span className="font-medium text-foreground">₹{parseFloat(propertyValue).toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Stamp Duty Amount</span>
                  <span className="font-medium text-foreground">₹{stampDuty.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Registration Charges</span>
                  <span className="font-medium text-foreground">₹{registrationFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 text-base">
                  <span className="font-bold text-foreground">Total Government Fees</span>
                  <span className="font-bold text-primary">₹{totalCost.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg flex gap-3">
              <Info className="h-5 w-5 text-accent shrink-0" />
              <p className="text-sm text-foreground/80">
                <strong>Disclaimer:</strong> Calculations are based on standard government rates. 
                Additional surcharges, cess, or location-specific charges (like metro cess) may apply.
                Consult a legal expert for the final challan amount.
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-xl border border-dashed border-border">
            <div className="bg-background p-4 rounded-full mb-4 shadow-sm">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Calculate Charges</h3>
            <p className="text-muted-foreground max-w-xs">
              Select a state and enter property value to see the stamp duty estimate.
            </p>
          </div>
        )}
      </CalculatorResults>
    </CalculatorShell>
  );
};

export default StampDutyCalculator;
