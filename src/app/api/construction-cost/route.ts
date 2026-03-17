import constructionData from "@/data/constructionData.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");

  if (city) {
    const cityData = constructionData.cities.find(
      (c) => c.city.toLowerCase() === city.toLowerCase()
    );
    
    if (cityData) {
      return Response.json(cityData);
    } else {
      return Response.json({ error: "City not found" }, { status: 404 });
    }
  }

  return Response.json(constructionData);
}
