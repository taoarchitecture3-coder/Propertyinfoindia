import { NextResponse } from "next/server";
import { getConstructionCost } from "@/lib/data-layer";
export const dynamic = 'force-dynamic'; // Prevent static generation error

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    if (city) {
      if (typeof city !== "string" || city.trim() === "") {
        return NextResponse.json({ error: "Invalid city parameter" }, { status: 400 });
      }

      const data = await getConstructionCost(city);
      
      if (!data) {
         return NextResponse.json({ error: "City not found" }, { status: 404 });
      }
      
      return NextResponse.json(data);
    }

    const cities = await getConstructionCost();

    return NextResponse.json({ cities });
  } catch (error) {
    console.error("API Error (construction-cost):", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
