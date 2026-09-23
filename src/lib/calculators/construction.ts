export function calculateConstructionCost(
  areaInSqft: number,
  avgCost: number,
  costLow: number,
  costHigh: number,
  laborPercent: number,
  materialPercent: number,
  quality: 'basic' | 'standard' | 'premium'
) {
  if (areaInSqft <= 0) {
    return { totalCost: 0, labourCost: 0, materialCost: 0 };
  }

  let costPerSqft = avgCost;
  
  if (quality === 'basic') {
    costPerSqft = costLow;
  } else if (quality === 'premium') {
    costPerSqft = costHigh;
  }

  const total = areaInSqft * costPerSqft;
  const labour = total * (laborPercent / 100);
  const material = total * (materialPercent / 100);

  return {
    totalCost: Math.round(total),
    labourCost: Math.round(labour),
    materialCost: Math.round(material),
  };
}
