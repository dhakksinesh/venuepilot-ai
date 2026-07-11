import { generateBriefing } from "@/app/lib/geminiAI";
import { auth as getServerSession } from "@/auth";

export async function POST(request) {
  const session = await getServerSession();
  try {
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const eventData = await request.json();
    const requiredFields = ['eventName', 'eventDateTime', 'venueAddress', 'travelDuration', 'weatherCondition', 'temperature', 'precipitationProbability', 'uvIndex', 'parkingName', 'restaurantName', 'restaurantRating'];

    const missingOps = requiredFields.filter(field => eventData[field] === undefined);
    if (missingOps.length > 0) {
      return Response.json({ error: `Missing fields: ${missingOps.join(', ')}` }, { status: 400 });
    }

    const briefing = await generateBriefing(eventData);
    return Response.json({ briefing });

  } catch (error) {
    console.error("Gemini API Error:", error.message || error);
    return Response.json({ error: `Gemini Error: ${error.message || "Unknown error"}` }, { status: 500 });
  }
}
