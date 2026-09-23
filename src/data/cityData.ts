interface CityConstructionData {
  city: string;
  state: string;
  tier: 1 | 2 | 3;
  cost_low: number;
  cost_avg: number;
  cost_high: number;
  labor_percent: number;
  material_percent: number;
  dataQuality: 'verified' | 'reliable' | 'estimated'; // Based on JLL, Multiplier, or State average
  baseCityMultiplier?: {
    city: string;
    value: number;
  };
}

export const cityConstructionData: CityConstructionData[] = [
  // Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', tier: 1, cost_low: 2200, cost_avg: 3000, cost_high: 4500, labor_percent: 38, material_percent: 62, dataQuality: 'verified' },
  { city: 'Pune', state: 'Maharashtra', tier: 1, cost_low: 1800, cost_avg: 2500, cost_high: 3800, labor_percent: 36, material_percent: 64, dataQuality: 'verified' },
  { city: 'Thane', state: 'Maharashtra', tier: 2, cost_low: 2200, cost_avg: 3100, cost_high: 4700, labor_percent: 38, material_percent: 62, dataQuality: 'reliable', baseCityMultiplier: { city: 'Pune', value: 1.28 } },
  { city: 'Navi Mumbai', state: 'Maharashtra', tier: 2, cost_low: 2200, cost_avg: 3200, cost_high: 4900, labor_percent: 38, material_percent: 62, dataQuality: 'reliable', baseCityMultiplier: { city: 'Pune', value: 1.32 } },
  { city: 'Nagpur', state: 'Maharashtra', tier: 2, cost_low: 1550, cost_avg: 2150, cost_high: 3300, labor_percent: 34, material_percent: 66, dataQuality: 'reliable', baseCityMultiplier: { city: 'Pune', value: 0.87 } },
  { city: 'Nashik', state: 'Maharashtra', tier: 2, cost_low: 1450, cost_avg: 2000, cost_high: 3050, labor_percent: 32, material_percent: 68, dataQuality: 'reliable', baseCityMultiplier: { city: 'Pune', value: 0.81 } },
  { city: 'Aurangabad', state: 'Maharashtra', tier: 3, cost_low: 1350, cost_avg: 1850, cost_high: 2850, labor_percent: 32, material_percent: 68, dataQuality: 'estimated', baseCityMultiplier: { city: 'Pune', value: 0.76 } },
  { city: 'Kolhapur', state: 'Maharashtra', tier: 3, cost_low: 1420, cost_avg: 1970, cost_high: 3000, labor_percent: 32, material_percent: 68, dataQuality: 'estimated', baseCityMultiplier: { city: 'Pune', value: 0.79 } },
  { city: 'Solapur', state: 'Maharashtra', tier: 3, cost_low: 1350, cost_avg: 1870, cost_high: 2850, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Pune', value: 0.75 } },

  // Karnataka
  { city: 'Bengaluru', state: 'Karnataka', tier: 1, cost_low: 1900, cost_avg: 2600, cost_high: 4000, labor_percent: 35, material_percent: 65, dataQuality: 'verified' },
  { city: 'Mysuru', state: 'Karnataka', tier: 2, cost_low: 1500, cost_avg: 2050, cost_high: 3100, labor_percent: 32, material_percent: 68, dataQuality: 'reliable', baseCityMultiplier: { city: 'Bengaluru', value: 0.78 } },
  { city: 'Mangaluru', state: 'Karnataka', tier: 2, cost_low: 1550, cost_avg: 2100, cost_high: 3200, labor_percent: 33, material_percent: 67, dataQuality: 'reliable', baseCityMultiplier: { city: 'Bengaluru', value: 0.80 } },
  { city: 'Hubli', state: 'Karnataka', tier: 3, cost_low: 1400, cost_avg: 1900, cost_high: 2900, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Bengaluru', value: 0.72 } },
  { city: 'Belagavi', state: 'Karnataka', tier: 3, cost_low: 1350, cost_avg: 1800, cost_high: 2800, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Bengaluru', value: 0.70 } },

  // Delhi NCR
  { city: 'Delhi', state: 'Delhi', tier: 1, cost_low: 1900, cost_avg: 2700, cost_high: 4200, labor_percent: 37, material_percent: 63, dataQuality: 'verified' },
  { city: 'Gurugram', state: 'Haryana', tier: 1, cost_low: 2550, cost_avg: 3600, cost_high: 5600, labor_percent: 38, material_percent: 62, dataQuality: 'verified', baseCityMultiplier: { city: 'Delhi', value: 1.35 } },
  { city: 'Noida', state: 'Uttar Pradesh', tier: 1, cost_low: 2250, cost_avg: 3200, cost_high: 5000, labor_percent: 36, material_percent: 64, dataQuality: 'verified', baseCityMultiplier: { city: 'Delhi', value: 1.20 } },
  { city: 'Ghaziabad', state: 'Uttar Pradesh', tier: 2, cost_low: 2100, cost_avg: 2970, cost_high: 4600, labor_percent: 35, material_percent: 65, dataQuality: 'reliable', baseCityMultiplier: { city: 'Delhi', value: 1.10 } },
  { city: 'Faridabad', state: 'Haryana', tier: 2, cost_low: 1800, cost_avg: 2550, cost_high: 3990, labor_percent: 34, material_percent: 66, dataQuality: 'reliable', baseCityMultiplier: { city: 'Delhi', value: 0.95 } },

  // Telangana / AP
  { city: 'Hyderabad', state: 'Telangana', tier: 1, cost_low: 1700, cost_avg: 2400, cost_high: 3700, labor_percent: 35, material_percent: 65, dataQuality: 'verified' },
  { city: 'Secunderabad', state: 'Telangana', tier: 1, cost_low: 1800, cost_avg: 2550, cost_high: 3900, labor_percent: 35, material_percent: 65, dataQuality: 'reliable', baseCityMultiplier: { city: 'Hyderabad', value: 1.05 } },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', tier: 2, cost_low: 1400, cost_avg: 2000, cost_high: 3050, labor_percent: 33, material_percent: 67, dataQuality: 'reliable', baseCityMultiplier: { city: 'Hyderabad', value: 0.83 } },
  { city: 'Vijayawada', state: 'Andhra Pradesh', tier: 2, cost_low: 1300, cost_avg: 1850, cost_high: 2800, labor_percent: 33, material_percent: 67, dataQuality: 'estimated', baseCityMultiplier: { city: 'Hyderabad', value: 0.80 } },
  { city: 'Warangal', state: 'Telangana', tier: 3, cost_low: 1250, cost_avg: 1750, cost_high: 2650, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Hyderabad', value: 0.72 } },

  // Tamil Nadu
  { city: 'Chennai', state: 'Tamil Nadu', tier: 1, cost_low: 1750, cost_avg: 2450, cost_high: 3600, labor_percent: 34, material_percent: 66, dataQuality: 'verified' },
  { city: 'Coimbatore', state: 'Tamil Nadu', tier: 2, cost_low: 1450, cost_avg: 2000, cost_high: 3000, labor_percent: 32, material_percent: 68, dataQuality: 'reliable', baseCityMultiplier: { city: 'Chennai', value: 0.82 } },
  { city: 'Madurai', state: 'Tamil Nadu', tier: 2, cost_low: 1350, cost_avg: 1900, cost_high: 2850, labor_percent: 32, material_percent: 68, dataQuality: 'reliable', baseCityMultiplier: { city: 'Chennai', value: 0.78 } },
  { city: 'Salem', state: 'Tamil Nadu', tier: 3, cost_low: 1250, cost_avg: 1750, cost_high: 2600, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Chennai', value: 0.72 } },
  { city: 'Tiruchirappalli', state: 'Tamil Nadu', tier: 3, cost_low: 1300, cost_avg: 1800, cost_high: 2650, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Chennai', value: 0.74 } },

  // Gujarat
  { city: 'Ahmedabad', state: 'Gujarat', tier: 1, cost_low: 1500, cost_avg: 2100, cost_high: 3200, labor_percent: 32, material_percent: 68, dataQuality: 'verified' },
  { city: 'Surat', state: 'Gujarat', tier: 1, cost_low: 1600, cost_avg: 2200, cost_high: 3350, labor_percent: 33, material_percent: 67, dataQuality: 'reliable', baseCityMultiplier: { city: 'Ahmedabad', value: 1.05 } },
  { city: 'Vadodara', state: 'Gujarat', tier: 2, cost_low: 1300, cost_avg: 1850, cost_high: 2800, labor_percent: 31, material_percent: 69, dataQuality: 'reliable', baseCityMultiplier: { city: 'Ahmedabad', value: 0.88 } },
  { city: 'Rajkot', state: 'Gujarat', tier: 2, cost_low: 1250, cost_avg: 1730, cost_high: 2600, labor_percent: 30, material_percent: 70, dataQuality: 'reliable', baseCityMultiplier: { city: 'Ahmedabad', value: 0.82 } },
  { city: 'Gandhinagar', state: 'Gujarat', tier: 2, cost_low: 1420, cost_avg: 2000, cost_high: 3050, labor_percent: 32, material_percent: 68, dataQuality: 'reliable', baseCityMultiplier: { city: 'Ahmedabad', value: 0.95 } },

  // West Bengal
  { city: 'Kolkata', state: 'West Bengal', tier: 1, cost_low: 1600, cost_avg: 2200, cost_high: 3400, labor_percent: 35, material_percent: 65, dataQuality: 'verified' },

  // Kerala
  { city: 'Kochi', state: 'Kerala', tier: 1, cost_low: 1800, cost_avg: 2500, cost_high: 3800, labor_percent: 40, material_percent: 60, dataQuality: 'verified' },
  { city: 'Thiruvananthapuram', state: 'Kerala', tier: 2, cost_low: 1500, cost_avg: 2050, cost_high: 3100, labor_percent: 38, material_percent: 62, dataQuality: 'estimated', baseCityMultiplier: { city: 'Kochi', value: 0.85 } },

  // Rajasthan
  { city: 'Jaipur', state: 'Rajasthan', tier: 1, cost_low: 1400, cost_avg: 1900, cost_high: 2900, labor_percent: 32, material_percent: 68, dataQuality: 'verified' },
  { city: 'Jodhpur', state: 'Rajasthan', tier: 2, cost_low: 1200, cost_avg: 1650, cost_high: 2500, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Jaipur', value: 0.86 } },
  { city: 'Udaipur', state: 'Rajasthan', tier: 2, cost_low: 1250, cost_avg: 1700, cost_high: 2550, labor_percent: 32, material_percent: 68, dataQuality: 'estimated', baseCityMultiplier: { city: 'Jaipur', value: 0.89 } },

  // Uttar Pradesh
  { city: 'Lucknow', state: 'Uttar Pradesh', tier: 1, cost_low: 1400, cost_avg: 1900, cost_high: 2800, labor_percent: 33, material_percent: 67, dataQuality: 'verified' },
  { city: 'Kanpur', state: 'Uttar Pradesh', tier: 2, cost_low: 1300, cost_avg: 1750, cost_high: 2600, labor_percent: 31, material_percent: 69, dataQuality: 'reliable', baseCityMultiplier: { city: 'Lucknow', value: 0.92 } },
  { city: 'Agra', state: 'Uttar Pradesh', tier: 2, cost_low: 1250, cost_avg: 1680, cost_high: 2500, labor_percent: 30, material_percent: 70, dataQuality: 'reliable', baseCityMultiplier: { city: 'Lucknow', value: 0.88 } },
  { city: 'Varanasi', state: 'Uttar Pradesh', tier: 2, cost_low: 1200, cost_avg: 1620, cost_high: 2400, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Lucknow', value: 0.85 } },
  { city: 'Prayagraj', state: 'Uttar Pradesh', tier: 2, cost_low: 1150, cost_avg: 1550, cost_high: 2300, labor_percent: 30, material_percent: 70, dataQuality: 'estimated', baseCityMultiplier: { city: 'Lucknow', value: 0.82 } },

  // Madhya Pradesh
  { city: 'Indore', state: 'Madhya Pradesh', tier: 1, cost_low: 1350, cost_avg: 1850, cost_high: 2800, labor_percent: 32, material_percent: 68, dataQuality: 'verified' },
  { city: 'Bhopal', state: 'Madhya Pradesh', tier: 2, cost_low: 1300, cost_avg: 1800, cost_high: 2700, labor_percent: 32, material_percent: 68, dataQuality: 'reliable', baseCityMultiplier: { city: 'Indore', value: 0.97 } },

  // Punjab & HR
  { city: 'Chandigarh', state: 'Chandigarh', tier: 1, cost_low: 1600, cost_avg: 2200, cost_high: 3400, labor_percent: 35, material_percent: 65, dataQuality: 'verified' },
  { city: 'Ludhiana', state: 'Punjab', tier: 2, cost_low: 1400, cost_avg: 1900, cost_high: 2900, labor_percent: 33, material_percent: 67, dataQuality: 'estimated', baseCityMultiplier: { city: 'Chandigarh', value: 0.88 } },
  { city: 'Amritsar', state: 'Punjab', tier: 2, cost_low: 1350, cost_avg: 1850, cost_high: 2800, labor_percent: 32, material_percent: 68, dataQuality: 'estimated', baseCityMultiplier: { city: 'Chandigarh', value: 0.85 } },

  // Others
  { city: 'Patna', state: 'Bihar', tier: 2, cost_low: 1200, cost_avg: 1650, cost_high: 2500, labor_percent: 30, material_percent: 70, dataQuality: 'estimated' },
  { city: 'Bhubaneswar', state: 'Odisha', tier: 2, cost_low: 1300, cost_avg: 1800, cost_high: 2700, labor_percent: 32, material_percent: 68, dataQuality: 'estimated' },
  { city: 'Guwahati', state: 'Assam', tier: 2, cost_low: 1350, cost_avg: 1850, cost_high: 2800, labor_percent: 33, material_percent: 67, dataQuality: 'estimated' },
  { city: 'Dehradun', state: 'Uttarakhand', tier: 2, cost_low: 1400, cost_avg: 1900, cost_high: 2900, labor_percent: 35, material_percent: 65, dataQuality: 'estimated' },
  { city: 'Ranchi', state: 'Jharkhand', tier: 2, cost_low: 1200, cost_avg: 1650, cost_high: 2500, labor_percent: 32, material_percent: 68, dataQuality: 'estimated' },
  { city: 'Raipur', state: 'Chhattisgarh', tier: 2, cost_low: 1250, cost_avg: 1700, cost_high: 2550, labor_percent: 32, material_percent: 68, dataQuality: 'estimated' },
];

