export function calculateMaterials(
  areaVal: number,
  stateName: string,
  materialPrices?: any
) {
  if (areaVal <= 0) {
    return null;
  }

  // Base factors per sq ft
  const cement = areaVal * 0.4; // bags
  const sand = areaVal * 0.816; // cubic ft
  const aggregate = areaVal * 0.608; // cubic ft
  const steel = areaVal * 4; // kg
  const bricks = areaVal * 8; // pieces
  const flooring = areaVal * 1.3; // sq ft (including wastage)
  const paint = areaVal * 0.18; // litres

  let costs: any = {};

  if (materialPrices && materialPrices.state === stateName) {
    costs = {
      cement: Math.ceil(cement) * materialPrices.cement_bag,
      steel: Math.ceil(steel) * materialPrices.steel_per_kg,
      sand: Math.ceil(sand * (materialPrices.sand_per_ton / 20)), // Approx 20 cft per ton
      aggregate: Math.ceil(aggregate * (materialPrices.sand_per_ton / 25)), // Usually cheaper than sand
      bricks: Math.ceil(bricks * (materialPrices.brick_per_1000 ? materialPrices.brick_per_1000 / 1000 : 8)), 
      paint: Math.ceil(paint * 250), // Approx 200-300 rs per litre
    };
  }

  return {
    cement: { qty: Math.ceil(cement), cost: costs.cement || 0 },
    sand: { qty: Math.ceil(sand), cost: costs.sand || 0 },
    aggregate: { qty: Math.ceil(aggregate), cost: costs.aggregate || 0 },
    steel: { qty: Math.ceil(steel), cost: costs.steel || 0 },
    bricks: { qty: Math.ceil(bricks), cost: costs.bricks || 0 },
    flooring: { qty: Math.ceil(flooring), cost: 0 },
    paint: { qty: Math.ceil(paint), cost: costs.paint || 0 },
    state: stateName
  };
}
