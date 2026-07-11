import { GoogleGenerativeAI } from '@google/generative-ai';

export async function generateBriefing(eventData) {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const model = genAI.getGenerativeModel({ model: modelName });

  const prompt = `
You are VenuePilot AI, a smart event assistant. Generate a friendly, helpful, concise event day briefing for the user.

Event: ${eventData.eventName}
Date and Time: ${eventData.eventDateTime}
Venue: ${eventData.venueAddress}
Travel Time: ${eventData.travelDuration} by car with traffic
Weather at event time: ${eventData.weatherCondition}, ${eventData.temperature} degrees Celsius, ${eventData.precipitationProbability} percent chance of rain, UV Index ${eventData.uvIndex}
Nearby Parking: ${eventData.parkingName}
Nearby Food: ${eventData.restaurantName} rated ${eventData.restaurantRating} stars

Generate exactly:
1. A 2-sentence event summary
2. What to wear and what to bring based on the weather
3. When to leave calculated from travel time plus 15 minute buffer
4. One practical tip about parking or food nearby
5. A weather warning only if rain probability is over 40 percent or UV index is over 6

Use a friendly, practical, concise tone. Format with bullet points.`

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}
