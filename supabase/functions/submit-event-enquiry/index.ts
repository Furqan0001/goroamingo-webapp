
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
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

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  try {
    const TURNSTILE_SECRET_KEY = Deno.env.get("TURNSTILE_SECRET_KEY");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get(
      "SUPABASE_SERVICE_ROLE_KEY"
    );

    if (
      !TURNSTILE_SECRET_KEY ||
      !SUPABASE_URL ||
      !SUPABASE_SERVICE_ROLE_KEY
    ) {
      console.error("Server configuration is missing.");
      return jsonResponse({ error: "Server configuration error." }, 500);
    }

    const body = await req.json();

    const {
      name,
      email,
      phone,
      occasion,
      event_date,
      guests,
      location,
      message,
      turnstileToken,
    } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 100 ||
      typeof email !== "string" ||
      !isValidEmail(email.trim()) ||
      email.length > 254 ||
      typeof phone !== "string" ||
      !phone.trim() ||
      phone.trim().length > 30 ||
      typeof occasion !== "string" ||
      ![
        "Romantic Celebration",
        "Wedding & Engagement",
        "Birthday & Party",
        "Ceremony & Gathering",
        "Custom Event",
      ].includes(occasion) ||
      typeof event_date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(event_date) ||
      !Number.isInteger(guests) ||
      guests < 1 ||
      guests > 10000 ||
     (location != null &&
  (typeof location !== "string" || location.length > 150)) ||
(message != null &&
  (typeof message !== "string" || message.length > 2000)) ||
      typeof turnstileToken !== "string" ||
      !turnstileToken
    ) {
      return jsonResponse({ error: "Please provide valid event details." }, 400);
    }

    // Validate event date and reject invalid calendar dates
    const parsedDate = new Date(`${event_date}T00:00:00Z`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== event_date
    ) {
      return jsonResponse({ error: "Please provide a valid event date." }, 400);
    }

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    if (event_date < today) {
      return jsonResponse(
        { error: "Event date cannot be in the past." },
        400
      );
    }

    // Verify Cloudflare Turnstile
    const turnstileResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: TURNSTILE_SECRET_KEY,
          response: turnstileToken,
        }),
      }
    );

    const turnstileResult = await turnstileResponse.json();

    if (!turnstileResult.success) {
      return jsonResponse(
        { error: "Security verification failed. Please try again." },
        403
      );
    }

    // Insert event enquiry using the service role key
    const dbResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/event_requests`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          occasion,
          event_date,
          guests,
          location: location?.trim() || null,
          message: message?.trim() || null,
        }),
      }
    );

    if (!dbResponse.ok) {
      const error = await dbResponse.text();
      console.error("Event enquiry database error:", error);
      return jsonResponse(
        { error: "Unable to submit your enquiry. Please try again." },
        500
      );
    }

    return jsonResponse({
      success: true,
      message: "Your event enquiry has been received.",
    });
  } catch (error) {
    console.error("Event enquiry error:", error);
    return jsonResponse(
      { error: "Something went wrong. Please try again." },
      500
    );
  }
});
