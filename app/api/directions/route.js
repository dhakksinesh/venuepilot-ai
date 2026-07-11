import { getTravelTime, getRoute } from "@/app/lib/googleDirections";
import { cache } from "@/app/lib/cache";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const originLat = searchParams.get('originLat');
  const originLng = searchParams.get('originLng');
  const destination = searchParams.get('destination'); // address or lat,lng
  const eventDateTime = searchParams.get('eventDateTime');
  
  if (!originLat || !originLng || !destination || !eventDateTime) {
    return Response.json({ error: "Missing required direction parameters" }, { status: 400 });
  }

  const cacheKey = `dir_${originLat}_${originLng}_${destination}_${eventDateTime}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return Response.json(cachedData);

  try {
    const travelTime = await getTravelTime(originLat, originLng, destination, eventDateTime);
    const routeData = await getRoute(originLat, originLng, destination);
    
    const responseData = {
      travelTime,
      route: routeData.fullResponse,
      instructions: routeData.instructions
    };
    
    cache.set(cacheKey, responseData, 300);
    return Response.json(responseData);
  } catch (error) {
    console.error("Directions API Error:", error.message || error);
    return Response.json({ error: `Failed to fetch directions: ${error.message || "Unknown error"}` }, { status: 500 });
  }
}
