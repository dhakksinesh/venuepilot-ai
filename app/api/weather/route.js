import { getWeatherForecast, getCurrentConditions } from "@/app/lib/googleWeather";
import { cache } from "@/app/lib/cache";
import { isToday } from "date-fns";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const eventDateTime = searchParams.get('eventDateTime');
  
  if (!lat || !lng || !eventDateTime || isNaN(Number(lat)) || isNaN(Number(lng))) {
    return Response.json({ error: "Valid lat, lng and eventDateTime are required" }, { status: 400 });
  }

  const cacheKey = `weather_${lat}_${lng}_${eventDateTime}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return Response.json(cachedData);

  try {
    let targetHourParams = null;
    let targetHourWeather = null;
    const eventTime = new Date(eventDateTime);

    if (isToday(eventTime)) {
      const current = await getCurrentConditions(lat, lng);
      // For immediate events, current weather works
      targetHourWeather = current;
    } else {
      const forecast = await getWeatherForecast(lat, lng, eventDateTime);
      // Since it's a mock response in googleWeather.js based on prompt constraints,
      // it returns an object directly for simplicity.
      targetHourWeather = forecast;
    }
    
    if (!targetHourWeather) {
      return Response.json({ error: "Weather data not available" }, { status: 404 });
    }

    cache.set(cacheKey, targetHourWeather, 600);
    return Response.json(targetHourWeather);
  } catch (error) {
    console.error("Weather API Error:", error);
    return Response.json({ error: "Failed to fetch weather" }, { status: 500 });
  }
}
