// Netlify Function — captures Skool Dropout lead and pushes to GHL RickRobbins.com sub-account

const LOCATION_ID = "L88sOLbYiVWLKDj3Ozqe";

const MIN_ELAPSED_MS = 2000;
const MAX_GMAIL_DOTS = 2;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function looksLikeBot({ email, website, elapsed }) {
  if (typeof website === "string" && website.trim() !== "") return "honeypot";
  if (typeof elapsed === "number" && elapsed >= 0 && elapsed < MIN_ELAPSED_MS) return "too-fast";
  if (typeof email === "string") {
    const at = email.lastIndexOf("@");
    if (at > 0) {
      const local = email.slice(0, at).toLowerCase();
      const domain = email.slice(at + 1).toLowerCase();
      if (domain === "gmail.com" || domain === "googlemail.com") {
        if ((local.match(/\./g) || []).length > MAX_GMAIL_DOTS) return "gmail-dot-trick";
      }
    }
  }
  return null;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: CORS_HEADERS });
  }

  try {
    const body = await req.json();
    const { email, name, website, elapsed } = body;

    if (!email || !EMAIL_RE.test(String(email))) {
      return new Response(JSON.stringify({ error: "Invalid email" }), { status: 400, headers: CORS_HEADERS });
    }

    const botReason = looksLikeBot({ email, website, elapsed });
    if (botReason) {
      return new Response(JSON.stringify({ success: true, ignored: true }), { status: 200, headers: CORS_HEADERS });
    }

    const apiKey = process.env.GHL_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Server not configured" }), { status: 500, headers: CORS_HEADERS });
    }

    // Build contact payload
    const contactPayload = {
      locationId: LOCATION_ID,
      email: email,
      source: "Skool Dropout Lead Magnet",
      tags: ["skool-dropout", "lead-magnet", "skills"],
    };

    // Add name if provided
    if (name && name.trim()) {
      const parts = name.trim().split(/\s+/);
      contactPayload.firstName = parts[0];
      if (parts.length > 1) contactPayload.lastName = parts.slice(1).join(" ");
    }

    const response = await fetch("https://services.leadconnectorhq.com/contacts/", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Version: "2021-07-28",
      },
      body: JSON.stringify(contactPayload),
    });

    const data = await response.json();

    if (!response.ok) {
      if (data?.message?.includes?.("already exists") || response.status === 400) {
        // Contact exists — search for them and add tags
        try {
          const searchRes = await fetch(
            `https://services.leadconnectorhq.com/contacts/search/duplicate?locationId=${LOCATION_ID}&email=${encodeURIComponent(email)}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                Version: "2021-07-28",
              },
            }
          );
          const searchData = await searchRes.json();
          const contactId = searchData?.contact?.id;

          if (contactId) {
            // Add tags to existing contact (POST /tags appends; PUT would replace all their tags)
            await fetch(`https://services.leadconnectorhq.com/contacts/${contactId}/tags`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                Version: "2021-07-28",
              },
              body: JSON.stringify({
                tags: ["skool-dropout", "lead-magnet", "skills"],
              }),
            });
          }
        } catch (tagErr) {
          // Non-critical — contact exists, tags just didn't get added
        }
        return new Response(JSON.stringify({ success: true, existing: true }), { status: 200, headers: CORS_HEADERS });
      }
      return new Response(JSON.stringify({ error: "Submission failed", details: data }), { status: 500, headers: CORS_HEADERS });
    }

    return new Response(JSON.stringify({ success: true, contact: data.contact }), { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: CORS_HEADERS });
  }
};
