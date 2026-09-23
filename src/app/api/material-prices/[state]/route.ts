import { NextResponse } from "next/server";
import { getMaterialPrices } from "@/lib/data-layer";
import { unstable_cache } from "next/cache";

export const revalidate = 300; // Cache for 5 minutes

const getCachedMaterialPricesByState = unstable_cache(
  async (state: string) => getMaterialPrices(state),
  ['material-prices-state'],
  { revalidate: 300 }
);

export async function GET(
  request: Request,
  { params }: { params: Promise<{ state: string }> }
) {
  try {
    const { state } = await params;

    if (!state || typeof state !== "string" || state.trim() === "") {
      return NextResponse.json({ error: "Invalid state parameter" }, { status: 400 });
    }

    const data = await getCachedMaterialPricesByState(state);

    if (!data) {
      return NextResponse.json({ error: "State not found" }, { status: 404 });
    }

    // Ensure data is not an array (or take the first element if it is)
    const dataItem = Array.isArray(data) ? data[0] : data;

    if (!dataItem) {
      return NextResponse.json(
        { error: `Material prices for state '${state}' not found` },
        { status: 404 }
      );
    }

    const result = {
      state: dataItem.state,
      cement_bag: dataItem.cement,
      steel_per_kg: dataItem.steel,
      sand_per_ton: dataItem.sand,
      brick_per_1000: dataItem.brick,
      last_updated: dataItem.last_updated
    };

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      }
    });
  } catch (error) {
    console.error("API Error (material-prices):", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
