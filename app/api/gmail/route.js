import { auth as getServerSession } from "@/auth";
import { sendReminderEmail } from "@/app/lib/googleGmail";

export async function POST(request) {
  const session = await getServerSession();
  try {
    if (!session || !session.accessToken) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const emailData = await request.json();
    const requiredFields = ['eventName', 'eventDateTime', 'venueAddress', 'weatherSummary', 'leaveByTime', 'geminiBriefing'];
    const missingOps = requiredFields.filter(f => emailData[f] === undefined);
    if (missingOps.length > 0) {
      return Response.json({ error: `Missing email fields: ${missingOps.join(', ')}` }, { status: 400 });
    }

    const sent = await sendReminderEmail(session.accessToken, session.user.email, emailData);

    return Response.json({ success: true });

  } catch (error) {
    console.error("Gmail API Error:", error);
    return Response.json({ error: "Failed to send email" }, { status: 500 });
  }
}
