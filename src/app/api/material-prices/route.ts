import { NextResponse } from "next/server";
import { getMaterialPrices } from "@/lib/data-layer";
import { unstable_cache } from "next/cache";

export const revalidate = 300; // Cache for 5 minutes

const getCachedMaterialPricesAll = unstable_cache(
  async () => getMaterialPrices(),
  ['material-prices-all'],
  { revalidate: 300 }
);

export async function GET() {
  try {
    const data = await getCachedMaterialPricesAll();

    const dataArray = Array.isArray(data) ? data : [data];

    const materials = dataArray.reduce((acc: any, item: any) => {
      acc[item.state] = {
        cement_bag: item.cement,
        steel_per_kg: item.steel,
        sand_per_ton: item.sand,
        brick_per_1000: item.brick
      };
      return acc;
    }, {} as Record<string, any>);

    const result = {
      materials,
      last_updated: dataArray.length > 0 ? dataArray[0].last_updated : new Date().toISOString().split('T')[0]
    };

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      }
    });
  } catch (error) {
    console.error("API Error (material-prices list):", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
