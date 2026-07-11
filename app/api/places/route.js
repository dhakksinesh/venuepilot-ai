import { getNearbyPlaces } from "@/app/lib/googlePlaces";
import { cache } from "@/app/lib/cache";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const type = searchParams.get('type');
  
  if (!lat || !lng || !type) {
    return Response.json({ error: "Lat, lng and type are required" }, { status: 400 });
  }

  const radius = (type === 'parking' || type === 'lodging') ? 1000 : 500;
  const cacheKey = `places_${lat}_${lng}_${type}`;
  
  const cachedData = cache.get(cacheKey);
  if (cachedData) return Response.json(cachedData);

  try {
    const places = await getNearbyPlaces(lat, lng, type, radius);
    cache.set(cacheKey, places, 600);
    return Response.json(places);
  } catch (error) {
    console.error("Places API Error:", error.message || error);
    return Response.json({ error: `Failed to fetch nearby places: ${error.message || "Unknown error"}` }, { status: 500 });
  }
}
