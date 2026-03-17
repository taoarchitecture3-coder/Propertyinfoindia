export type QualityType = 'economical' | 'standard' | 'premium';

export interface CalculationResult {
  totalCost: number;
  materialCost: number;
  labourCost: number;
  otherCost: number;
  area: number;
  ratePerSqFt: number;
  quality: QualityType;
  city: string;
  includesGST: boolean;
  includesInteriors: boolean;
}
