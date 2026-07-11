import { google } from 'googleapis';

export async function sendReminderEmail(accessToken, userEmail, emailData) {
  const oAuth2Client = new google.auth.OAuth2();
  oAuth2Client.setCredentials({ access_token: accessToken });
  const gmail = google.gmail({ version: 'v1', auth: oAuth2Client });

  const { eventName, eventDateTime, venueAddress, weatherSummary, leaveByTime, geminiBriefing } = emailData;

  const subject = `VenuePilot AI Reminder: ${eventName} is coming up!`;
  const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString('base64')}?=`;
  const messageParts = [
    `From: VenuePilot AI <${userEmail}>`,
    `To: ${userEmail}`,
    `Subject: ${utf8Subject}`,
    'Content-Type: text/html; charset=utf-8',
    'MIME-Version: 1.0',
    '',
    `
      <div style="background-color: #f4f4f4; padding: 40px 20px; font-family: 'Helvetica', Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 4px solid #000000; box-shadow: 12px 12px 0px 0px #000000;">
          <!-- Header -->
          <div style="background-color: #000000; padding: 20px; text-align: center;">
            <div style="display: inline-block; background-color: #ff90e8; border: 3px solid #ffffff; padding: 10px 20px; transform: rotate(-1deg);">
              <h1 style="margin: 0; font-size: 24px; font-weight: 900; text-transform: uppercase; color: #000000; font-style: italic; letter-spacing: -1px;">VenuePilot AI</h1>
            </div>
          </div>

          <!-- Content -->
          <div style="padding: 30px;">
            <h2 style="font-size: 28px; font-weight: 900; text-transform: uppercase; margin-bottom: 20px; line-height: 1; letter-spacing: -1px;">${eventName}</h2>
            
            <div style="background-color: #ffc900; border: 3px solid #000000; padding: 15px; margin-bottom: 25px; box-shadow: 4px 4px 0px 0px #000000;">
              <p style="margin: 0; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px;">Departure Info</p>
              <p style="margin: 5px 0 0; font-size: 20px; font-weight: 900;">Leave by: ${leaveByTime}</p>
            </div>

            <div style="margin-bottom: 25px;">
              <p style="margin: 0; font-weight: 900; text-transform: uppercase; font-size: 12px; color: #666;">Venue & Weather</p>
              <p style="margin: 5px 0; font-weight: 800; font-size: 16px;">📍 ${venueAddress}</p>
              <p style="margin: 5px 0; font-weight: 800; font-size: 16px;">☁️ ${weatherSummary}</p>
            </div>

            <div style="background-color: #ff90e8; border: 3px solid #000000; padding: 20px; box-shadow: 6px 6px 0px 0px #000000;">
              <p style="margin: 0 0 15px; font-weight: 900; text-transform: uppercase; font-size: 14px; border-bottom: 2px solid #000; display: inline-block;">AI Intelligence Briefing</p>
              <div style="font-size: 15px; line-height: 1.6; font-weight: 700;">
                ${geminiBriefing.replace(/\n/g, '<br/>')}
              </div>
            </div>

            <div style="margin-top: 50px; text-align: center; border-top: 2px solid #000; padding-top: 30px;">
              <p style="margin: 0 0 15px; font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: 3px; color: #666;">powered by</p>
              <div style="display: inline-block; background-color: #ff90e8; color: #000; padding: 10px 20px; border: 3px solid #000000; box-shadow: 4px 4px 0px 0px #000000; font-weight: 900; font-size: 16px; text-transform: uppercase; font-style: italic; transform: rotate(-1deg);">
                VENUEPILOT AI
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  ];

  const message = messageParts.join('\r\n');
  const encodedMessage = Buffer.from(message)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodedMessage,
    },
  });

  return true;
}
