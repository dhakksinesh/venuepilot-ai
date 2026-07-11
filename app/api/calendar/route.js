import { auth as getServerSession } from "@/auth";
import { getCalendarEvents } from "@/app/lib/googleCalendar";
import { cache } from "@/app/lib/cache";

export async function GET(request) {
  const session = await getServerSession();
  try {
    if (!session || !session.accessToken) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Token refresh failed — user must re-login
    if (session.error === "RefreshAccessTokenError") {
      return Response.json({ error: "Session expired. Please sign out and sign in again." }, { status: 401 });
    }

    const cacheKey = `calendar_${session.user.email}`;
    const cachedData = cache.get(cacheKey);
    if (cachedData) return Response.json(cachedData);

    const events = await getCalendarEvents(session.accessToken);
    cache.set(cacheKey, events, 300);

    return Response.json(events);
  } catch (error) {
    console.error("Calendar API Error:", error);
    return Response.json({ error: "Failed to fetch events" }, { status: 500 });
  }
}
