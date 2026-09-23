"use client";

import React, { useState, useEffect } from 'react';
import { TrendingUp, Percent, DollarSign, Calendar, Info, CheckCircle } from 'lucide-react';
import { CalculatorShell, CalculatorInputs, CalculatorResults } from './calculator/CalculatorShell';
import { ResultCard } from './calculator/ResultCard';
import { Input } from './ui/Input';

const LoanEligibilityCalculator: React.FC = () => {
  const [income, setIncome] = useState<string>('');
  const [interestRate, setInterestRate] = useState<string>('8.5');
  const [tenure, setTenure] = useState<string>('20');
  const [otherEmi, setOtherEmi] = useState<string>('0');
  const [maxLoan, setMaxLoan] = useState<number>(0);
  const [monthlyEmi, setMonthlyEmi] = useState<number>(0);

  const calculateEligibility = () => {
    const monthlyIncome = parseFloat(income);
    const rate = parseFloat(interestRate);
    const years = parseFloat(tenure);
    const existingEmi = parseFloat(otherEmi) || 0;

    if (monthlyIncome > 0 && rate > 0 && years > 0) {
      // Banks typically consider 50-60% of net income as disposable for EMI
      // We'll use a sliding scale: 40% for low income, up to 65% for high income
      let foir = 0.50; // Fixed Obligation to Income Ratio
      if (monthlyIncome < 25000) foir = 0.40;
      else if (monthlyIncome > 200000) foir = 0.65;
      else if (monthlyIncome > 100000) foir = 0.60;

      const availableEmi = (monthlyIncome * foir) - existingEmi;

      if (availableEmi > 0) {
        const r = rate / 12 / 100;
        const n = years * 12;
        
        // Max Loan Amount Formula derivation from EMI formula
        // P = EMI * ((1+r)^n - 1) / (r * (1+r)^n)
        
        const loanAmount = availableEmi * (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
        
        setMaxLoan(Math.round(loanAmount));
        setMonthlyEmi(Math.round(availableEmi));
      } else {
        setMaxLoan(0);
        setMonthlyEmi(0);
      }
    } else {
      setMaxLoan(0);
      setMonthlyEmi(0);
    }
  };

  useEffect(() => {
    calculateEligibility();
  }, [income, interestRate, tenure, otherEmi]);

  return (
    <CalculatorShell
      title="Home Loan Eligibility"
      description="Check how much loan amount you can qualify for based on your income and existing obligations."
      icon={<TrendingUp className="h-6 w-6" />}
    >
      <CalculatorInputs>
        <Input
          label="Net Monthly Income (₹)"
          type="number"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          placeholder="e.g. 50000"
          icon={<DollarSign className="h-5 w-5" />}
          min={0}
        />

        <Input
          label="Interest Rate (% p.a.)"
          type="number"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          placeholder="e.g. 8.5"
          icon={<Percent className="h-5 w-5" />}
          step={0.1}
          min={0.1}
        />

        <Input
          label="Loan Tenure (Years)"
          type="number"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="e.g. 20"
          icon={<Calendar className="h-5 w-5" />}
          min={1}
          max={30}
        />
        <div className="text-right text-xs text-muted-foreground mt-1 px-1">Max 30 years</div>

        <Input
          label="Other Monthly EMIs (if any)"
          type="number"
          value={otherEmi}
          onChange={(e) => setOtherEmi(e.target.value)}
          placeholder="0"
          icon={<DollarSign className="h-5 w-5" />}
          min={0}
        />
      </CalculatorInputs>

      <CalculatorResults>
        {maxLoan > 0 ? (
          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground rounded-none p-8 shadow-none text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-none blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
              
              <p className="text-primary-foreground/70 text-sm font-medium mb-2 uppercase tracking-wider">Maximum Loan Eligibility</p>
              <div className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-2">
                ₹{maxLoan.toLocaleString()}
              </div>
              <p className="text-primary-foreground/80 font-medium text-sm">
                Estimated EMI: ₹{monthlyEmi.toLocaleString()}/mo
              </p>
            </div>

            <div className="bg-card border border-border rounded-none p-6 shadow-none">
              <h4 className="font-heading font-bold text-foreground mb-4">Calculation Breakdown</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-none">
                  <span className="text-sm text-muted-foreground">Monthly Income</span>
                  <span className="font-bold text-foreground">₹{parseInt(income || '0').toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-none">
                  <span className="text-sm text-muted-foreground">Existing EMIs</span>
                  <span className="font-bold text-destructive">- ₹{parseInt(otherEmi || '0').toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-primary/5 border border-primary/10 rounded-none">
                  <span className="text-sm font-medium text-primary">Disposable for Loan</span>
                  <span className="font-bold text-primary">₹{monthlyEmi.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-secondary/50 border border-border rounded-none text-sm text-muted-foreground">
              <Info className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
              <p>
                Eligibility varies by bank. Factors like credit score (CIBIL &gt; 750), age, and employer category also significantly affect approval and interest rates.
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-none border border-dashed border-border">
            <div className="bg-background p-4 rounded-none mb-4 shadow-none">
              <CheckCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Check Your Eligibility</h3>
            <p className="text-muted-foreground max-w-xs">
              Enter your income and existing obligations to calculate your maximum home loan amount.
            </p>
          </div>
        )}
      </CalculatorResults>
    </CalculatorShell>
  );
};

export default LoanEligibilityCalculator;
