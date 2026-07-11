import { cache } from "@/app/lib/cache";
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const address = searchParams.get('address');
  
  if (!address) {
    return Response.json({ error: "Address is required" }, { status: 400 });
  }

  const cacheKey = `geocode_${address}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return Response.json(cachedData);

  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;
    
    const res = await fetch(url);
    const data = await res.json();
    
    if (data.status !== 'OK' || !data.results || data.results.length === 0) {
      console.error("Geocoding failed. Status from Google API:", data.status, data.error_message || "");
      return Response.json({ 
        error: `Location not found (Google API Status: ${data.status}). ${data.error_message || ""}` 
      }, { status: 404 });
    }

    const location = data.results[0].geometry.location;
    const formattedAddress = data.results[0].formatted_address;
    
    const result = { lat: location.lat, lng: location.lng, formatted_address: formattedAddress };
    cache.set(cacheKey, result, 86400); // 24h cache

    return Response.json(result);
  } catch (error) {
    console.error("Geocode API Error:", error);
    return Response.json({ error: "Failed to geocode address" }, { status: 500 });
  }
}
