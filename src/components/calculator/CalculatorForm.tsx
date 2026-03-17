import React, { useState, useEffect, useRef } from 'react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Switch } from '../ui/Switch';
import { Card } from '../ui/Card';
import { MapPin, Building2, Ruler, Layers, Info, HelpCircle } from 'lucide-react';
import { QualityType } from './types';

interface CalculatorFormProps {
  city: string;
  setCity: (city: string) => void;
  area: string;
  setArea: (area: string) => void;
  quality: QualityType;
  setQuality: (quality: QualityType) => void;
  floors: string;
  setFloors: (floors: string) => void;
  includeGST: boolean;
  setIncludeGST: (val: boolean) => void;
  includeInteriors: boolean;
  setIncludeInteriors: (val: boolean) => void;
  cities: { city: string; state: string }[];
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  city,
  setCity,
  area,
  setArea,
  quality,
  setQuality,
  floors,
  setFloors,
  includeGST,
  setIncludeGST,
  includeInteriors,
  setIncludeInteriors,
  cities,
}) => {
  const [citySearch, setCitySearch] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync city prop with search input
  useEffect(() => {
    if (city && city !== citySearch) {
      setCitySearch(city);
    }
  }, [city]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCityDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = cities.filter(c => 
    c.city.toLowerCase().includes(citySearch.toLowerCase()) || 
    c.state.toLowerCase().includes(citySearch.toLowerCase())
  );

  const handleCitySelect = (cityName: string) => {
    setCity(cityName);
    setCitySearch(cityName);
    setShowCityDropdown(false);
  };

  // Tooltip component (internal for now)
  const LabelWithTooltip = ({ label, tooltip }: { label: string, tooltip: string }) => (
    <div className="flex items-center gap-2 mb-2 group cursor-help w-fit">
      <label className="block text-sm font-semibold text-slate-700 cursor-pointer">
        {label}
      </label>
      <div className="relative">
        <HelpCircle className="h-4 w-4 text-slate-400 group-hover:text-primary-500 transition-colors" />
        <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-48 p-2 bg-slate-800 text-white text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
          {tooltip}
          <div className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
        </div>
      </div>
    </div>
  );

  return (
    <Card className="p-6 md:p-8 relative bg-white/50 backdrop-blur-sm border-white/60 shadow-xl">
      <div className="relative z-10 space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-xl font-heading font-bold text-slate-900">Project Details</h2>
          <p className="text-sm text-slate-500 mt-1">Enter your requirements to get an estimate.</p>
        </div>

        <div className="space-y-6">
          {/* City Autocomplete */}
        <div className="relative" ref={dropdownRef}>
          <LabelWithTooltip 
            label="Where is your property located?" 
            tooltip="Construction rates vary significantly by city tier and local labour costs." 
          />
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <MapPin className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder="Search city, PIN code or neighborhood"
              className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 shadow-sm hover:border-gray-300"
              value={citySearch}
              onChange={(e) => {
                setCitySearch(e.target.value);
                setShowCityDropdown(true);
                if (e.target.value === '') setCity('');
              }}
              onFocus={() => setShowCityDropdown(true)}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Start typing city or enter PIN code</p>
          
          {showCityDropdown && citySearch && (
            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-200 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
              {filteredCities.length > 0 ? (
                filteredCities.map((c) => (
                  <button
                    key={c.city}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
                    onClick={() => handleCitySelect(c.city)}
                  >
                    <div>
                      <span className="font-medium text-slate-800 block group-hover:text-primary-600 transition-colors">{c.city}</span>
                      <span className="text-xs text-slate-500">{c.state}</span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-slate-500 text-sm">
                  No cities found. Try a major city nearby.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Area Input */}
        <div>
          <LabelWithTooltip 
            label="Total built-up area (sq ft)" 
            tooltip="The total floor area of all floors combined, including walls and balconies."
          />
          <Input
            type="number"
            icon={<Ruler className="h-5 w-5" />}
            placeholder="e.g. 1500"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            min={100}
            className="font-medium"
          />
        </div>

        {/* Construction Quality */}
        <div>
          <LabelWithTooltip 
            label="Construction Quality" 
            tooltip="Determines the grade of materials (tiles, bathroom fittings, wood) used."
          />
          <Select
            icon={<Layers className="h-5 w-5" />}
            value={quality}
            onChange={(e) => setQuality(e.target.value as QualityType)}
            options={[
              { value: 'economical', label: 'Economical', subtext: '0.8x cost' },
              { value: 'standard', label: 'Standard (Good Quality)', subtext: '1.0x cost' },
              { value: 'premium', label: 'Premium (High-end)', subtext: '1.3x cost' },
            ]}
          />
          <div className="mt-2 p-3 bg-blue-50/50 rounded-lg border border-blue-100 flex gap-2">
            <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700 leading-relaxed">
              {quality === 'standard' 
                ? "Standard: Good-quality branded fittings, vitrified tiles, standard electric/plumbing. Best for self-use." 
                : quality === 'economical' 
                  ? "Economical: Basic local materials, cement flooring or basic tiles, essential fittings. Best for rental."
                  : "Premium: Italian marble/high-end tiles, teak wood, premium bathroom fittings, automation ready."}
            </p>
          </div>
        </div>

        {/* Floors */}
        <div>
          <LabelWithTooltip 
            label="Number of Floors" 
            tooltip="More floors may reduce cost per sq ft slightly due to shared foundation."
          />
          <Select
            icon={<Building2 className="h-5 w-5" />}
            value={floors}
            onChange={(e) => setFloors(e.target.value)}
            options={[
              { value: '1', label: 'Ground Floor only (G+0)' },
              { value: '2', label: 'G + 1 Floors' },
              { value: '3', label: 'G + 2 Floors' },
              { value: '4', label: 'G + 3 Floors' },
              { value: '5', label: 'G + 4 Floors' },
            ]}
          />
        </div>

        {/* Toggles */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors group">
            <div className="flex-1 mr-4">
              <div className="flex items-center gap-2 mb-0.5">
                <label className="text-sm font-medium text-slate-800 cursor-pointer group-hover:text-primary-700 transition-colors">Include GST (18%)</label>
                <span title="Government tax on construction services" className="cursor-help flex items-center">
                  <HelpCircle className="h-3 w-3 text-slate-300" />
                </span>
              </div>
              <p className="text-xs text-slate-500">Add Goods & Services Tax to estimate</p>
            </div>
            <Switch checked={includeGST} onCheckedChange={setIncludeGST} />
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors group">
            <div className="flex-1 mr-4">
               <div className="flex items-center gap-2 mb-0.5">
                <label className="text-sm font-medium text-slate-800 cursor-pointer group-hover:text-primary-700 transition-colors">Include Interiors</label>
                <span title="Fixed furniture like wardrobes and kitchen" className="cursor-help flex items-center">
                  <HelpCircle className="h-3 w-3 text-slate-300" />
                </span>
              </div>
              <p className="text-xs text-slate-500">Wardrobes, kitchen cabinets, false ceiling</p>
            </div>
            <Switch checked={includeInteriors} onCheckedChange={setIncludeInteriors} />
          </div>
        </div>
      </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute inset-0 overflow-hidden rounded-[16px] pointer-events-none z-0">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-gradient-to-tr from-secondary-100 to-primary-100 rounded-full blur-3xl opacity-40"></div>
      </div>
    </Card>
  );
};
