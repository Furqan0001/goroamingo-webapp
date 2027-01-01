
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
      console.error("Required server secrets are missing.");
      return jsonResponse(
        { error: "Server configuration error." },
        500
      );
    }

    const body = await req.json();

    const {
      name,
      email,
      phone,
      start_date,
      end_date,
      travellers,
      budget,
      message,
      stay_id,
      stay_name,
      stay_slug,
      turnstileToken,
    } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof start_date !== "string" ||
      typeof end_date !== "string" ||
      typeof travellers !== "string" ||
      !travellers.trim() ||
      typeof turnstileToken !== "string" ||
      !turnstileToken
    ) {
      return jsonResponse(
        { error: "Please provide valid enquiry details." },
        400
      );
    }

   // Validate selected accommodation
const hasStay = Boolean(stay_id || stay_name || stay_slug);

let verifiedStay: {
  destination?: string | null;
  location?: string | null;
} | null = null;

if (hasStay) {
  if (
    typeof stay_id !== "string" ||
    typeof stay_name !== "string" ||
    !stay_name.trim() ||
    typeof stay_slug !== "string" ||
    !stay_slug.trim()
  ) {
    return jsonResponse(
      { error: "Invalid accommodation details." },
      400
    );
  }

  const stayResponse = await fetch(
    `${SUPABASE_URL}/rest/v1/stays?id=eq.${encodeURIComponent(stay_id)}&slug=eq.${encodeURIComponent(stay_slug)}&published=eq.true&select=id,name,slug,destination,location`,
    {
      headers: {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      },
    }
  );

  if (!stayResponse.ok) {
    const errorDetails = await stayResponse.text();
    console.error("Stay verification failed:", errorDetails);

    return jsonResponse(
      { error: "Unable to verify the selected accommodation." },
      500
    );
  }

  const stays = await stayResponse.json();

  if (
    !stays.length ||
    stays[0].name !== stay_name.trim()
  ) {
    return jsonResponse(
      { error: "This accommodation is no longer available." },
      400
    );
  }

  verifiedStay = stays[0];
}

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    function isValidDate(value: string): boolean {
      if (!datePattern.test(value)) return false;

      const date = new Date(`${value}T00:00:00.000Z`);

      return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
    }

    // Get today's date in Kashmir/India time
    const dateParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());

    const today = `${dateParts.find(p => p.type === "year")?.value}-${dateParts.find(p => p.type === "month")?.value}-${dateParts.find(p => p.type === "day")?.value}`;

    if (!isValidDate(start_date) || !isValidDate(end_date)) {
      return jsonResponse(
        { error: "Please provide valid travel dates." },
        400
      );
    }

    if (start_date <= today) {
      return jsonResponse(
        { error: "Travel start date must be tomorrow or later." },
        400
      );
    }

    if (end_date <= start_date) {
      return jsonResponse(
        { error: "Travel end date must be at least one day after the start date." },
        400
      );
    }

    if (
      name.length > 120 ||
      email.length > 254 ||
      travellers.length > 100 ||
      (phone && (typeof phone !== "string" || phone.length > 30)) ||
      (budget && (typeof budget !== "string" || budget.length > 100)) ||
      (message && (typeof message !== "string" || message.length > 2000))
    ) {
      return jsonResponse(
        { error: "Some enquiry fields are too long." },
        400
      );
    }

    // Verify the Cloudflare Turnstile token
    const verificationForm = new FormData();
    verificationForm.append("secret", TURNSTILE_SECRET_KEY);
    verificationForm.append("response", turnstileToken);

    const verificationResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: verificationForm,
      }
    );

    const verification = await verificationResponse.json();

    if (!verification.success) {
      console.warn(
        "Turnstile verification failed:",
        verification["error-codes"]
      );

      return jsonResponse(
        { error: "Verification failed. Please try again." },
        403
      );
    }

    // Prepare enquiry for Supabase
    const enquiry = {
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || null,
      start_date,
      end_date,
      travellers: travellers.trim(),
      budget: budget?.trim() || null,
      message: message?.trim() || null,
      stay_id: hasStay ? stay_id : null,
stay_name: hasStay ? stay_name.trim() : null,
stay_slug: hasStay ? stay_slug.trim() : null,
stay_destination: verifiedStay?.destination ?? null,
stay_location: verifiedStay?.location ?? null,
    };

    // Insert using the server-side service role key
    const insertResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/trip_requests`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(enquiry),
      }
    );

    if (!insertResponse.ok) {
      const errorDetails = await insertResponse.text();
      console.error("Enquiry insert failed:", errorDetails);

      return jsonResponse(
        { error: "Unable to submit your enquiry. Please try again." },
        500
      );
    }

    return jsonResponse({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);

    return jsonResponse(
      { error: "Something went wrong. Please try again." },
      500
    );
  }
});
