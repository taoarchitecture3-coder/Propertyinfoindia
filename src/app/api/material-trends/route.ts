import materialTrends from "@/data/materialTrends.json";

export async function GET() {
  return Response.json(materialTrends);
}
