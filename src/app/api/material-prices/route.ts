import materialPrices from "@/data/materialPrices.json";

export async function GET() {
  return Response.json(materialPrices);
}
