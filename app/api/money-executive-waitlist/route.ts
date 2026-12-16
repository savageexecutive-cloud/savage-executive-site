import { NextRequest, NextResponse } from "next/server";

// Waitlist for The Money Executive.
// Subscribes the person straight to a Kit tag, so these signups stay
// separate from The Briefing form and its welcome email.
// Set KIT_MONEY_EXECUTIVE_TAG_ID in Vercel to the tag's ID from Kit.

const EDITIONS = new Set(["church", "workplace", "both"]);

export async function POST(req: NextRequest) {
  try {
    const { email, name, edition } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const kitApiKey = process.env.KIT_API_KEY;
    const tagId = process.env.KIT_MONEY_EXECUTIVE_TAG_ID;

    if (!kitApiKey || !tagId) {
      console.error("[Money Executive] KIT_API_KEY or KIT_MONEY_EXECUTIVE_TAG_ID not configured");
      return NextResponse.json(
        { error: "The waitlist isn’t open yet. Please try again soon." },
        { status: 503 }
      );
    }

    const kitRes = await fetch(
      `https://api.convertkit.com/v3/tags/${encodeURIComponent(tagId)}/subscribe`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: kitApiKey,
          email,
          ...(name && { first_name: name }),
          ...(EDITIONS.has(edition) && {
            fields: { money_executive_edition: edition },
          }),
        }),
      }
    );

    if (!kitRes.ok) {
      const err = await kitRes.text();
      console.error(`[Kit API] Tag subscribe failed (${kitRes.status}):`, err);
      return NextResponse.json(
        { error: "Signup failed. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Money Executive] Error:", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
