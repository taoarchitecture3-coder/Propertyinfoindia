import { NextResponse } from "next/server";
import materialTrends from "@/data/materialTrends.json";

export const revalidate = 86400; // Cache for 24 hours

export async function GET() {
  try {
    return NextResponse.json(materialTrends);
  } catch (error) {
    console.error("API Error (material-trends):", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
