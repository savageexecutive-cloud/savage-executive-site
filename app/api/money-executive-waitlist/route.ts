import { NextRequest, NextResponse } from "next/server";

// Waitlist for The Money Executive.
// Subscribes the person straight to a Kit tag, so these signups stay
// separate from The Briefing form and its welcome email.
// Set KIT_MONEY_EXECUTIVE_TAG_ID in Vercel to the tag's ID from Kit.
//
// Leaders get their own tags, so pastors and employers never mix with
// individual households:
//   audience "pastor"   -> KIT_TME_PASTOR_TAG_ID   (The Money Health of Your Church)
//   audience "employer" -> KIT_TME_EMPLOYER_TAG_ID (What Money Stress Costs Your Company)
// If a leader tag is not set yet, the signup still lands on the main tag with
// the money_executive_audience field filled in, so nobody is lost.

const EDITIONS = new Set(["church", "workplace", "both"]);
const AUDIENCE_TAGS: Record<string, string | undefined> = {
  pastor: process.env.KIT_TME_PASTOR_TAG_ID,
  employer: process.env.KIT_TME_EMPLOYER_TAG_ID,
};

function clean(value: unknown, max = 120): string | undefined {
  if (typeof value !== "string") return undefined;
  const v = value.trim().slice(0, max);
  return v || undefined;
}

export async function POST(req: NextRequest) {
  try {
    const { email, name, edition, audience, organization, headcount, source } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const kitApiKey = process.env.KIT_API_KEY;
    const mainTagId = process.env.KIT_MONEY_EXECUTIVE_TAG_ID;
    const leader = typeof audience === "string" && audience in AUDIENCE_TAGS ? audience : undefined;
    const tagId = (leader && AUDIENCE_TAGS[leader]) || mainTagId;

    if (!kitApiKey || !tagId) {
      console.error("[Money Executive] KIT_API_KEY or a Money Executive tag ID is not configured");
      return NextResponse.json(
        { error: "The waitlist isn’t open yet. Please try again soon." },
        { status: 503 }
      );
    }
    if (leader && !AUDIENCE_TAGS[leader]) {
      console.warn(`[Money Executive] No Kit tag set for audience "${leader}"; using the main tag`);
    }

    const fields: Record<string, string> = {};
    if (EDITIONS.has(edition)) fields.money_executive_edition = edition;
    if (leader) {
      fields.money_executive_audience = leader;
      fields.money_executive_edition = leader === "pastor" ? "church" : "workplace";
    }
    const org = clean(organization);
    if (org) fields.money_executive_organization = org;
    const size = clean(headcount, 12);
    if (size) fields.money_executive_headcount = size;
    const src = clean(source, 60);
    if (src) fields.money_executive_source = src;

    const kitRes = await fetch(
      `https://api.convertkit.com/v3/tags/${encodeURIComponent(tagId)}/subscribe`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: kitApiKey,
          email,
          ...(clean(name) && { first_name: clean(name) }),
          ...(Object.keys(fields).length > 0 && { fields }),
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
