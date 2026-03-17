import materialPrices from "@/data/materialPrices.json";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ state: string }> }
) {
  const { state } = await params;

  // Use type assertion since we know the structure of materialPrices
  const prices = materialPrices.materials as Record<string, any>;
  const data = prices[state];

  if (!data) {
    return Response.json({ error: "State not found" }, { status: 404 });
  }

  return Response.json({
    state,
    ...data,
    last_updated: materialPrices.last_updated
  });
}
