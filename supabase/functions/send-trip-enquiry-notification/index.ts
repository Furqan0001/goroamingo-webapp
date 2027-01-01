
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
    const WEBHOOK_SECRET = Deno.env.get("WEBHOOK_SECRET");
    const receivedSecret = req.headers.get("x-webhook-secret");

    if (!WEBHOOK_SECRET || receivedSecret !== WEBHOOK_SECRET) {
      console.warn("Webhook authentication failed.");
      return jsonResponse({ error: "Unauthorized." }, 401);
    }

    // Read environment variables
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    const NOTIFICATION_EMAIL = Deno.env.get("NOTIFICATION_EMAIL");

    if (!RESEND_API_KEY || !NOTIFICATION_EMAIL) {
      console.error("Email configuration is missing.");
      return jsonResponse(
        { error: "Email configuration error." },
        500
      );
    }

    // Read Supabase webhook payload
    const payload = await req.json();
    const enquiry = payload.record;

    if (!enquiry || !enquiry.email || !enquiry.name) {
      return jsonResponse(
        { error: "Invalid enquiry payload." },
        400
      );
    }

    const name = escapeHtml(enquiry.name);
    const email = escapeHtml(enquiry.email);
    const phone = escapeHtml(enquiry.phone || "Not provided");
    const startDate = escapeHtml(enquiry.start_date);
    const endDate = escapeHtml(enquiry.end_date);
    const travellers = escapeHtml(enquiry.travellers);
    const budget = escapeHtml(enquiry.budget || "Not specified");
    const message = escapeHtml(
      enquiry.message || "No additional message provided."
    );
    const stayName = enquiry.stay_name
  ? escapeHtml(enquiry.stay_name)
  : null;

const staySlug = enquiry.stay_slug
  ? escapeHtml(enquiry.stay_slug)
  : null;
  const stayDestination = enquiry.stay_destination
  ? escapeHtml(enquiry.stay_destination)
  : null;

const stayLocation = enquiry.stay_location
  ? escapeHtml(enquiry.stay_location)
  : null;
  const stayUrl = staySlug
  ? `https://goroamingo.com/stays/${encodeURIComponent(String(enquiry.stay_slug))}`
  : null;

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Trip Enquiry - GoRoamingo</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f1eb; font-family:Arial, Helvetica, sans-serif; color:#292720;">

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f1eb; padding:35px 12px;">
    <tr>
      <td align="center">

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px; background-color:#ffffff;">

          <!-- Header -->
          <tr>
            <td style="background-color:#20231f; padding:38px 35px 34px; text-align:center;">

              <p style="margin:0 0 12px; color:#c9a96e; font-size:10px; letter-spacing:4px; text-transform:uppercase;">
                GoRoamingo · Kashmir
              </p>

              <h1 style="margin:0; color:#ffffff; font-family:Georgia,serif; font-size:30px; font-weight:normal; line-height:1.3;">
                A New Journey Begins
              </h1>

              <p style="margin:13px 0 0; color:#d3d0c8; font-size:13px; line-height:1.7;">
                A new trip enquiry has arrived.
              </p>

              <div style="width:45px; height:1px; background-color:#c9a96e; margin:23px auto 0;"></div>

            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:34px 35px 22px;">

              <p style="margin:0 0 10px; color:#a48754; font-size:10px; letter-spacing:2px; text-transform:uppercase;">
                New Enquiry Received
              </p>

              <h2 style="margin:0; color:#292720; font-family:Georgia,serif; font-size:23px; font-weight:normal;">
                A traveller is planning a Kashmir escape.
              </h2>

              <p style="margin:13px 0 0; color:#77736b; font-size:13px; line-height:1.8;">
                You have received a new trip request through the GoRoamingo website. Here are the details.
              </p>

            </td>
          </tr>

          <!-- Traveller Details -->
          <tr>
            <td style="padding:12px 35px 8px;">

              <p style="margin:0 0 15px; color:#a48754; font-size:10px; letter-spacing:2px; text-transform:uppercase;">
                01 — Traveller Details
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8f7f3;">

                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; width:35%; color:#888277; font-size:12px;">Full Name</td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px; font-weight:bold;">${name}</td>
                </tr>

                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#888277; font-size:12px;">Email</td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px;">${email}</td>
                </tr>

                <tr>
                  <td style="padding:14px 16px; color:#888277; font-size:12px;">Phone</td>
                  <td style="padding:14px 16px; color:#292720; font-size:13px;">${phone}</td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- Trip Details -->
          <tr>
            <td style="padding:28px 35px 8px;">

              <p style="margin:0 0 15px; color:#a48754; font-size:10px; letter-spacing:2px; text-transform:uppercase;">
                02 — Journey Details
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8f7f3;">

                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; width:35%; color:#888277; font-size:12px;">Arrival Date</td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px;">${startDate}</td>
                </tr>

                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#888277; font-size:12px;">Departure Date</td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px;">${endDate}</td>
                </tr>

                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#888277; font-size:12px;">Travellers</td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px;">${travellers}</td>
                </tr>

                <tr>
                  <td style="padding:14px 16px; color:#888277; font-size:12px;">Budget</td>
                  <td style="padding:14px 16px; color:#292720; font-size:13px;">${budget}</td>
                </tr>

              </table>
            </td>
          </tr>
          <!-- Selected Accommodation -->
          ${stayName ? `
          <tr>
            <td style="padding:28px 35px 8px;">
              <p style="margin:0 0 15px; color:#a48754; font-size:10px; letter-spacing:2px; text-transform:uppercase;">
                03 — Stay Enquiry
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8f7f3;">
                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#888277; font-size:12px; width:35%;">
                    Selected Property
                  </td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:14px; font-weight:bold;">
                    ${stayName}
                  </td>
                </tr>
                ${stayDestination ? `
                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#888277; font-size:12px;">
                    Destination
                  </td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px;">
                    ${stayDestination}
                  </td>
                </tr>
                ` : ""}
                ${stayLocation ? `
                <tr>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#888277; font-size:12px;">
                    Area / Location
                  </td>
                  <td style="padding:14px 16px; border-bottom:1px solid #eae7df; color:#292720; font-size:13px;">
                    ${stayLocation}
                  </td>
                </tr>
                ` : ""}
                <tr>
                  <td style="padding:14px 16px; color:#888277; font-size:12px;">
                    Property Page
                  </td>
                  <td style="padding:14px 16px; font-size:13px;">
                    <a href="${stayUrl}" style="color:#292c26; font-weight:bold;">
                      View Stay on GoRoamingo
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ` : ""}
          <!-- Message -->
          <tr>
            <td style="padding:28px 35px 34px;">

              <p style="margin:0 0 15px; color:#a48754; font-size:10px; letter-spacing:2px; text-transform:uppercase;">
                ${stayName ? "04" : "03"} — Traveller's Message
              </p>

              <div style="background-color:#f8f7f3; border-left:3px solid #c9a96e; padding:18px 20px;">
                <p style="margin:0; color:#5f5a50; font-size:13px; line-height:1.9; white-space:pre-wrap;">${message}</p>
              </div>

            </td>
          </tr>

          <!-- Reply CTA -->
          <tr>
            <td style="padding:0 35px 38px; text-align:center;">

              <a href="mailto:${encodeURIComponent(String(enquiry.email))}?subject=${encodeURIComponent("Your Kashmir Trip Enquiry - GoRoamingo")}"
                 style="display:inline-block; background-color:#292c26; color:#ffffff; text-decoration:none; padding:15px 28px; font-size:11px; letter-spacing:1.5px; text-transform:uppercase;">
                Reply to Traveller
              </a>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#20231f; padding:28px 25px; text-align:center;">

              <p style="margin:0 0 9px; color:#c9a96e; font-family:Georgia,serif; font-size:19px;">
                GoRoamingo
              </p>

              <p style="margin:0; color:#c8c5bc; font-size:11px; line-height:1.8;">
                Discover Kashmir. Experience it differently.
              </p>

              <p style="margin:14px 0 0; color:#99968d; font-size:10px;">
                Kashmir, Jammu &amp; Kashmir, India
              </p>

              <p style="margin:17px 0 0; color:#77766f; font-size:9px; letter-spacing:1px;">
                AUTOMATED TRIP ENQUIRY NOTIFICATION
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
GOROAMINGO — NEW TRIP ENQUIRY

A traveller is planning a Kashmir escape.

TRAVELLER DETAILS
Name: ${enquiry.name}
Email: ${enquiry.email}
Phone: ${enquiry.phone || "Not provided"}

JOURNEY DETAILS
Arrival Date: ${enquiry.start_date}
Departure Date: ${enquiry.end_date}
Travellers: ${enquiry.travellers}
Budget: ${enquiry.budget || "Not specified"}

${enquiry.stay_name ? `
SELECTED ACCOMMODATION
Property: ${enquiry.stay_name}
Property Slug: ${enquiry.stay_slug || "Not provided"}
` : ""}

TRAVELLER'S MESSAGE
${enquiry.message || "No additional message provided."}

Reply to the traveller: ${enquiry.email}

GoRoamingo
Discover Kashmir. Experience it differently.
Kashmir, Jammu & Kashmir, India
    `;

    // Send email using Resend
    const resendResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "GoRoamingo <info@goroamingo.com>",
          to: [NOTIFICATION_EMAIL],
          subject: `New Trip Enquiry — ${enquiry.name}`,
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

    console.log("Trip enquiry notification email sent.");

    return jsonResponse({
      success: true,
      message: "Notification email sent successfully.",
    });
  } catch (error) {
    console.error("Notification function error:", error);

    return jsonResponse(
      { error: "Something went wrong." },
      500
    );
  }
});
