
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-webhook-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  try {
    // Verify webhook secret
    const WEBHOOK_SECRET = Deno.env.get("EVENT_WEBHOOK_SECRET");
    const receivedSecret = req.headers.get("x-webhook-secret");

    if (!WEBHOOK_SECRET || receivedSecret !== WEBHOOK_SECRET) {
      console.warn("Event webhook authentication failed.");
      return jsonResponse({ error: "Unauthorized." }, 401);
    }

    // Read Resend configuration
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    const NOTIFICATION_EMAIL = Deno.env.get("NOTIFICATION_EMAIL");

    if (!RESEND_API_KEY || !NOTIFICATION_EMAIL) {
      console.error("Email configuration is missing.");
      return jsonResponse(
        { error: "Email configuration error." },
        500
      );
    }

    // Read database webhook payload
    const payload = await req.json();
    const enquiry = payload.record;

    if (!enquiry || !enquiry.email || !enquiry.name) {
      return jsonResponse(
        { error: "Invalid event enquiry payload." },
        400
      );
    }

    const name = escapeHtml(enquiry.name);
    const email = escapeHtml(enquiry.email);
    const phone = escapeHtml(enquiry.phone);
    const occasion = escapeHtml(enquiry.occasion);
    const eventDate = escapeHtml(enquiry.event_date);
    const guests = escapeHtml(enquiry.guests);
    const location = escapeHtml(
      enquiry.location || "Not specified"
    );
    const message = escapeHtml(
      enquiry.message || "No additional details provided."
    );

    const replyEmail = encodeURIComponent(String(enquiry.email));

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Event Enquiry | GoRoamingo</title>
</head>

<body style="margin:0;padding:0;background-color:#f3f0e9;font-family:Arial,Helvetica,sans-serif;color:#292823;">

  <div style="display:none;font-size:1px;color:#f3f0e9;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    A new celebration enquiry has arrived. Review the event details inside.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f3f0e9;padding:36px 12px;">
    <tr>
      <td align="center">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;background-color:#ffffff;">

          <!-- HEADER -->
          <tr>
            <td style="background-color:#24231f;padding:36px 32px;text-align:center;">

              <p style="margin:0;color:#c5a574;font-family:Georgia,serif;font-size:25px;letter-spacing:3px;">
                GoRoamingo
              </p>

              <p style="margin:10px 0 0;color:#d5d0c5;font-size:10px;letter-spacing:3px;text-transform:uppercase;">
                Discover Kashmir. Experience it differently.
              </p>

            </td>
          </tr>

          <!-- TITLE -->
          <tr>
            <td style="padding:42px 36px 26px;">

              <p style="margin:0 0 13px;color:#a17c49;font-size:10px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;">
                EVENT MANAGEMENT
              </p>

              <h1 style="margin:0;color:#292823;font-family:Georgia,'Times New Roman',serif;font-size:32px;font-weight:normal;line-height:1.25;">
                A New Celebration<br>Awaits.
              </h1>

              <p style="margin:17px 0 0;color:#77736c;font-size:14px;line-height:1.8;">
                You've received a new event enquiry through the GoRoamingo website. Here are the details shared by your prospective customer.
              </p>

              <div style="margin-top:28px;border-top:1px solid #eae5dc;"></div>

            </td>
          </tr>

          <!-- CUSTOMER DETAILS -->
          <tr>
            <td style="padding:0 36px 30px;">

              <p style="margin:0 0 20px;color:#a17c49;font-size:10px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
                01 &nbsp; CUSTOMER DETAILS
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeae3;color:#888176;font-size:13px;width:36%;">
                    Full name
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeae3;color:#292823;font-size:14px;font-weight:bold;">
                    ${name}
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeae3;color:#888176;font-size:13px;">
                    Email address
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeae3;color:#292823;font-size:14px;">
                    ${email}
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeae3;color:#888176;font-size:13px;">
                    Phone number
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eeeae3;color:#292823;font-size:14px;">
                    ${phone}
                  </td>
                </tr>

              </table>

            </td>
          </tr>

          <!-- EVENT DETAILS -->
          <tr>
            <td style="padding:0 36px 32px;">

              <p style="margin:0 0 20px;color:#a17c49;font-size:10px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
                02 &nbsp; CELEBRATION DETAILS
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f7f5f0;">

                <tr>
                  <td style="padding:20px 18px;width:50%;border-right:5px solid #ffffff;border-bottom:5px solid #ffffff;vertical-align:top;">
                    <p style="margin:0 0 8px;color:#928b7e;font-size:11px;text-transform:uppercase;letter-spacing:1px;">
                      Occasion
                    </p>
                    <p style="margin:0;color:#292823;font-family:Georgia,serif;font-size:17px;line-height:1.5;">
                      ${occasion}
                    </p>
                  </td>

                  <td style="padding:20px 18px;width:50%;border-bottom:5px solid #ffffff;vertical-align:top;">
                    <p style="margin:0 0 8px;color:#928b7e;font-size:11px;text-transform:uppercase;letter-spacing:1px;">
                      Event date
                    </p>
                    <p style="margin:0;color:#292823;font-family:Georgia,serif;font-size:17px;line-height:1.5;">
                      ${eventDate}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:20px 18px;border-right:5px solid #ffffff;vertical-align:top;">
                    <p style="margin:0 0 8px;color:#928b7e;font-size:11px;text-transform:uppercase;letter-spacing:1px;">
                      Expected guests
                    </p>
                    <p style="margin:0;color:#292823;font-family:Georgia,serif;font-size:17px;">
                      ${guests}
                    </p>
                  </td>

                  <td style="padding:20px 18px;vertical-align:top;">
                    <p style="margin:0 0 8px;color:#928b7e;font-size:11px;text-transform:uppercase;letter-spacing:1px;">
                      Preferred location
                    </p>
                    <p style="margin:0;color:#292823;font-family:Georgia,serif;font-size:17px;line-height:1.5;">
                      ${location}
                    </p>
                  </td>
                </tr>

              </table>

            </td>
          </tr>

          <!-- MESSAGE -->
          <tr>
            <td style="padding:0 36px 36px;">

              <p style="margin:0 0 17px;color:#a17c49;font-size:10px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
                03 &nbsp; CUSTOMER MESSAGE
              </p>

              <div style="background-color:#fbfaf7;border-left:3px solid #b99a6c;padding:22px 24px;">
                <p style="margin:0;color:#5d5951;font-family:Georgia,serif;font-size:16px;line-height:1.8;white-space:pre-wrap;">
                  ${message}
                </p>
              </div>

            </td>
          </tr>

          <!-- ACTION -->
          <tr>
            <td align="center" style="padding:0 36px 44px;">

              <a href="mailto:${replyEmail}" style="display:inline-block;background-color:#292823;color:#ffffff;text-decoration:none;padding:16px 32px;font-size:12px;font-weight:bold;letter-spacing:1px;">
                REPLY TO ENQUIRY
              </a>

              <p style="margin:18px 0 0;color:#8a857c;font-size:12px;line-height:1.7;">
                Reply directly to this email to connect with your customer.
              </p>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background-color:#24231f;padding:29px 25px;text-align:center;">

              <p style="margin:0;color:#c5a574;font-family:Georgia,serif;font-size:19px;letter-spacing:2px;">
                GoRoamingo
              </p>

              <p style="margin:12px 0 0;color:#c4beb2;font-size:11px;line-height:1.8;">
                Kashmir, Jammu &amp; Kashmir, India
              </p>

              <p style="margin:15px 0 0;color:#827e75;font-size:10px;line-height:1.7;">
                This is an automated notification from your GoRoamingo website.<br>
                Please do not reply to this notification address.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;

    const text = `
GOROAMINGO — NEW EVENT ENQUIRY

A new celebration enquiry has been received.

CUSTOMER DETAILS
Name: ${enquiry.name}
Email: ${enquiry.email}
Phone: ${enquiry.phone}

EVENT DETAILS
Occasion: ${enquiry.occasion}
Event Date: ${enquiry.event_date}
Expected Guests: ${enquiry.guests}
Preferred Location: ${enquiry.location || "Not specified"}

CUSTOMER MESSAGE
${enquiry.message || "No additional details provided."}

Reply to the customer: ${enquiry.email}

GoRoamingo
Kashmir, Jammu & Kashmir, India
    `.trim();

    // Send email through Resend
    const resendResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "GoRoamingo <onboarding@resend.dev>",
          to: [NOTIFICATION_EMAIL],
          subject: `New Event Enquiry — ${enquiry.name}`,
          html,
          text,
          reply_to: enquiry.email,
        }),
      }
    );

    const resendResult = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend email error:", resendResult);
      return jsonResponse(
        { error: "Unable to send notification email." },
        500
      );
    }

    console.log("Event enquiry notification email sent.");

    return jsonResponse({
      success: true,
      message: "Event notification email sent successfully.",
    });

  } catch (error) {
    console.error("Event notification error:", error);
    return jsonResponse(
      { error: "Something went wrong." },
      500
    );
  }
});
