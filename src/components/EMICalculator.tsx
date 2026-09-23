"use client";

import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, DollarSign, Calendar, Info, PieChart, Calculator } from 'lucide-react';
import { CalculatorShell, CalculatorInputs, CalculatorResults } from './calculator/CalculatorShell';
import { ResultCard } from './calculator/ResultCard';
import { Input } from './ui/Input';
import { useSession } from '@/components/SessionProvider';
import RecommendationWidget from './RecommendationWidget';

const EMICalculator: React.FC = () => {
  const { sessionId } = useSession();
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTenure, setLoanTenure] = useState('');
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const logTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (loanAmount && interestRate && loanTenure) {
      const principal = parseFloat(loanAmount);
      const rate = parseFloat(interestRate) / 100 / 12; // Monthly rate
      const tenure = parseFloat(loanTenure) * 12; // Months

      if (!isNaN(principal) && !isNaN(rate) && !isNaN(tenure) && principal > 0 && rate > 0 && tenure > 0) {
        // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
        const emiAmount = (principal * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1);
        const totalPay = emiAmount * tenure;
        const totalInt = totalPay - principal;

        setEmi(Math.round(emiAmount));
        setTotalInterest(Math.round(totalInt));
        setTotalPayment(Math.round(totalPay));
      } else {
        setEmi(0);
        setTotalInterest(0);
        setTotalPayment(0);
      }
    } else {
      setEmi(0);
      setTotalInterest(0);
      setTotalPayment(0);
    }
  }, [loanAmount, interestRate, loanTenure]);

  useEffect(() => {
    if (emi > 0 && sessionId) {
      if (logTimeoutRef.current) clearTimeout(logTimeoutRef.current);
      logTimeoutRef.current = setTimeout(() => {
        fetch('/api/log/calculation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_id: sessionId,
            type: 'emi',
            input_json: { loanAmount, interestRate, loanTenure },
            result_json: { emi, totalInterest, totalPayment }
          })
        }).catch(err => console.error('Silent log error', err));

        // Intelligence Layer: Track calculator usage
        import('@/lib/intelligence').then(({ trackFunnelStep }) => {
          trackFunnelStep(sessionId, 'calculator_used', { type: 'emi' });
        });
      }, 1000);
    }
    return () => {
      if (logTimeoutRef.current) clearTimeout(logTimeoutRef.current);
    };
  }, [emi, sessionId, loanAmount, interestRate, loanTenure, totalInterest, totalPayment]);

  return (
    <CalculatorShell
      title="Home Loan EMI Planner"
      description="Plan your monthly budget with accurate loan calculations and interest breakdowns."
      icon={<TrendingUp className="h-6 w-6" />}
    >
      <CalculatorInputs>
        <Input
          label="Loan Amount (₹)"
          type="number"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
          placeholder="e.g. 2500000"
          icon={<DollarSign className="h-5 w-5" />}
          min={1}
        />

        <Input
          label="Interest Rate (% p.a)"
          type="number"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          placeholder="e.g. 8.5"
          icon={<TrendingUp className="h-5 w-5" />}
          min={0.1}
          step={0.1}
        />

        <Input
          label="Loan Tenure (Years)"
          type="number"
          value={loanTenure}
          onChange={(e) => setLoanTenure(e.target.value)}
          placeholder="e.g. 20"
          icon={<Calendar className="h-5 w-5" />}
          min={1}
          max={30}
        />

        <div className="bg-blue-50 border border-blue-100 rounded-none p-4 flex gap-3 mt-4">
          <Info className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Did you know?</strong> Increasing your EMI by just 5% every year can help you close your loan much earlier and save significantly on interest.
          </p>
        </div>
      </CalculatorInputs>

      <CalculatorResults>
        {emi > 0 ? (
          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground rounded-none p-8 shadow-none relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-none blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              
              <div className="relative z-10 text-center">
                <p className="text-primary-foreground/70 text-sm font-medium mb-1 uppercase tracking-wider">Monthly Payment</p>
                <h3 className="text-5xl font-heading font-bold tracking-tight mb-2">₹{emi.toLocaleString()}</h3>
                <p className="text-primary-foreground/60 text-xs">Principal + Interest</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ResultCard
                label="Total Interest"
                value={`₹${totalInterest.toLocaleString()}`}
                subtext={`${Math.round((totalInterest / totalPayment) * 100)}% of total`}
                variant="default"
                icon={<PieChart className="h-5 w-5" />}
              />
              <ResultCard
                label="Total Payment"
                value={`₹${totalPayment.toLocaleString()}`}
                subtext={`Principal + Interest`}
                variant="default"
                icon={<DollarSign className="h-5 w-5" />}
              />
            </div>

            <div className="bg-card border border-border rounded-none p-6 shadow-none">
              <h4 className="font-heading font-bold text-foreground mb-4">Payment Breakup</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Principal</span>
                    <span className="font-medium text-foreground">{Math.round((parseFloat(loanAmount) / totalPayment) * 100)}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-none h-2 overflow-hidden">
                    <div 
                      className="bg-primary h-full rounded-none" 
                      style={{width: `${(parseFloat(loanAmount) / totalPayment) * 100}%`}}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Interest</span>
                    <span className="font-medium text-foreground">{Math.round((totalInterest / totalPayment) * 100)}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-none h-2 overflow-hidden">
                    <div 
                      className="bg-accent h-full rounded-none" 
                      style={{width: `${(totalInterest / totalPayment) * 100}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <RecommendationWidget />
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-none border border-dashed border-border">
            <div className="bg-background p-4 rounded-none mb-4 shadow-none">
              <Calculator className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Enter Loan Details</h3>
            <p className="text-muted-foreground max-w-xs">
              Fill in the loan amount, interest rate, and tenure to see your EMI breakdown.
            </p>
          </div>
        )}
      </CalculatorResults>
    </CalculatorShell>
  );
};

export default EMICalculator;
