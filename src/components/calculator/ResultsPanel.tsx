import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CalculationResult } from './types';
import { Download, Save, Phone, FileText, CheckCircle, ArrowRight, TrendingUp, PieChart, Shield } from 'lucide-react';
import { generateEstimatePDF } from '../../utils/pdfGenerator';

interface ResultsPanelProps {
  result: CalculationResult | null;
  isCalculating: boolean;
  hasCalculatedOnce: boolean;
}

const SAMPLE_RESULT: CalculationResult = {
  totalCost: 2450000,
  materialCost: 1470000,
  labourCost: 735000,
  otherCost: 245000,
  area: 1500,
  ratePerSqFt: 1633,
  quality: 'standard',
  city: 'Bangalore (Example)',
  includesGST: false,
  includesInteriors: false,
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, isCalculating, hasCalculatedOnce }) => {
  const [showActions, setShowActions] = useState(false);
  
  // Show actions only after first real calculation
  useEffect(() => {
    if (hasCalculatedOnce && result) {
      const timer = setTimeout(() => setShowActions(true), 500); // Slight delay for "reveal" effect
      return () => clearTimeout(timer);
    }
  }, [hasCalculatedOnce, result]);

  // Use sample data if no result yet
  const displayResult = result || SAMPLE_RESULT;
  const isSample = !result && !hasCalculatedOnce;

  // Percentage calculations
  const materialPct = Math.round((displayResult.materialCost / displayResult.totalCost) * 100);
  const labourPct = Math.round((displayResult.labourCost / displayResult.totalCost) * 100);
  const otherPct = 100 - materialPct - labourPct;

  const handleDownload = () => {
    if (isSample) return;
    generateEstimatePDF(displayResult);
  };

  const handleSave = () => {
    if (isSample) return;
    const savedEstimates = JSON.parse(localStorage.getItem('savedEstimates') || '[]');
    savedEstimates.push({ ...displayResult, date: new Date().toISOString() });
    localStorage.setItem('savedEstimates', JSON.stringify(savedEstimates));
    alert('Estimate saved to your browser storage!');
  };

  return (
    <div className="space-y-6">
      <Card className={`p-6 md:p-8 border-primary-100 shadow-xl shadow-primary-500/5 relative overflow-hidden transition-all duration-500 ${isSample ? 'opacity-90 grayscale-[0.3]' : 'opacity-100'}`}>
        
        {/* Sample Overlay Badge */}
        {isSample && (
          <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full border border-yellow-200 z-20 flex items-center gap-1">
            <Shield className="h-3 w-3" /> Example Estimate
          </div>
        )}

        {/* Loading Overlay */}
        {isCalculating && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-30 flex flex-col items-center justify-center transition-opacity duration-300">
            <div className="bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce-slight border border-slate-100">
              <div className="h-5 w-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="font-medium text-slate-700">Calculating best rates...</span>
            </div>
          </div>
        )}

        <div className="relative z-10">
          {/* Top Result */}
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-2">Estimated Construction Cost</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-slate-900 mb-3 tracking-tight">
              <span className="text-slate-400 text-3xl align-top mr-1 font-sans">₹</span>
              {displayResult.totalCost.toLocaleString('en-IN')}
            </h2>
            <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
               <p className="text-slate-600 text-sm font-medium">
                ₹{displayResult.ratePerSqFt.toLocaleString('en-IN')} / sq ft • {displayResult.quality.charAt(0).toUpperCase() + displayResult.quality.slice(1)} Quality
              </p>
            </div>
           
            {isSample && (
              <p className="mt-4 text-sm text-primary-600 font-medium animate-pulse">
                Enter your city & area to see your personalized estimate
              </p>
            )}
          </div>

          {/* Breakdown Cards */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
            <div className="bg-emerald-50/50 rounded-2xl p-3 md:p-4 border border-emerald-100 text-center hover:bg-emerald-50 transition-colors">
              <div className="text-[10px] md:text-xs font-bold text-emerald-700 uppercase mb-1 tracking-wider">Material</div>
              <div className="font-bold text-emerald-900 text-sm md:text-lg">₹{(displayResult.materialCost / 100000).toFixed(1)}L</div>
              <div className="text-[10px] text-emerald-600/80 font-medium">{materialPct}%</div>
            </div>
            
            <div className="bg-blue-50/50 rounded-2xl p-3 md:p-4 border border-blue-100 text-center hover:bg-blue-50 transition-colors">
              <div className="text-[10px] md:text-xs font-bold text-blue-700 uppercase mb-1 tracking-wider">Labour</div>
              <div className="font-bold text-blue-900 text-sm md:text-lg">₹{(displayResult.labourCost / 100000).toFixed(1)}L</div>
              <div className="text-[10px] text-blue-600/80 font-medium">{labourPct}%</div>
            </div>
            
            <div className="bg-purple-50/50 rounded-2xl p-3 md:p-4 border border-purple-100 text-center hover:bg-purple-50 transition-colors">
              <div className="text-[10px] md:text-xs font-bold text-purple-700 uppercase mb-1 tracking-wider">Other</div>
              <div className="font-bold text-purple-900 text-sm md:text-lg">₹{(displayResult.otherCost / 100000).toFixed(1)}L</div>
              <div className="text-[10px] text-purple-600/80 font-medium">GST/Misc</div>
            </div>
          </div>

          {/* Visual Breakdown (Stacked Bar) */}
          <div className="mb-8">
            <div className="flex justify-between text-xs text-slate-500 mb-3 font-medium px-1">
              <span className="flex items-center gap-1"><PieChart className="h-3 w-3" /> Cost Distribution</span>
              <span>100%</span>
            </div>
            <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden flex ring-1 ring-slate-200">
              <div 
                className="h-full bg-emerald-400 hover:bg-emerald-500 transition-colors relative group" 
                style={{ width: `${materialPct}%` }}
              >
                 <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Material: {materialPct}%</div>
              </div>
              <div 
                className="h-full bg-blue-400 hover:bg-blue-500 transition-colors relative group" 
                style={{ width: `${labourPct}%` }}
              >
                <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Labour: {labourPct}%</div>
              </div>
              <div 
                className="h-full bg-purple-400 hover:bg-purple-500 transition-colors relative group" 
                style={{ width: `${otherPct}%` }}
              >
                <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Other: {otherPct}%</div>
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-3 text-[10px] text-slate-500 font-medium">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>Material</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-blue-400"></div>Labour</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-purple-400"></div>Other</div>
            </div>
          </div>

          {/* Progressive Actions (The Engagement Trick) */}
          <div className={`space-y-4 pt-6 border-t border-slate-100 transition-all duration-700 transform ${showActions ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}>
            <Button 
              onClick={handleDownload} 
              className="w-full gap-2 shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/30 transition-all text-base py-6 rounded-xl" 
              size="lg"
            >
              <Download className="h-5 w-5" />
              Download Detailed Estimate (PDF)
            </Button>
            
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={handleSave} variant="secondary" className="gap-2 text-sm h-12 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm" size="md">
                <Save className="h-4 w-4 text-slate-500" />
                Save Estimate
              </Button>
              <Button variant="outline" className="gap-2 text-sm h-12 rounded-xl border-slate-200 text-slate-700 hover:border-primary-200 hover:text-primary-700 hover:bg-primary-50" size="md">
                <Phone className="h-4 w-4" />
                Contact Expert
              </Button>
            </div>
            
            <p className="text-center text-xs text-slate-400 pt-2">
              Free to use. Download includes detailed breakdown & data sources.
            </p>
          </div>

          {/* Trust Signals */}
          <div className="mt-8 pt-6 border-t border-slate-50 text-center">
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-3">Trusted By Homeowners</p>
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 bg-slate-50 inline-flex px-4 py-2 rounded-full">
              <CheckCircle className="h-3 w-3 text-green-500" />
              <span>Data source: CPWD & Market Rates</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span>Updated: Feb 2026</span>
            </div>
          </div>
        </div>
      </Card>
      
      {/* Contextual Next Steps (Only show after calculation) */}
      {showActions && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
           <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-primary-200 hover:shadow-md transition-all cursor-pointer group">
             <div className="flex items-start gap-4">
               <div className="bg-orange-50 p-2.5 rounded-xl group-hover:bg-orange-100 transition-colors">
                 <FileText className="h-5 w-5 text-orange-600" />
               </div>
               <div>
                 <h4 className="font-semibold text-slate-900 text-sm group-hover:text-primary-700 flex items-center gap-1">
                   Construction Steps Guide <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" />
                 </h4>
                 <p className="text-xs text-slate-500 mt-1 leading-relaxed">Read our guide on the 12 stages of home construction in India.</p>
               </div>
             </div>
           </div>

           <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-primary-200 hover:shadow-md transition-all cursor-pointer group">
             <div className="flex items-start gap-4">
               <div className="bg-indigo-50 p-2.5 rounded-xl group-hover:bg-indigo-100 transition-colors">
                 <TrendingUp className="h-5 w-5 text-indigo-600" />
               </div>
               <div>
                 <h4 className="font-semibold text-slate-900 text-sm group-hover:text-primary-700 flex items-center gap-1">
                   Material Price Tracker <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" />
                 </h4>
                 <p className="text-xs text-slate-500 mt-1 leading-relaxed">Check current rates for Cement, Steel, and Bricks in {displayResult.city.split(' ')[0]}.</p>
               </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};
