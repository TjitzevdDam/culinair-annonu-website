import { NextRequest, NextResponse } from "next/server";
import { sendContactNotification, type ContactLead } from "@/lib/email";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige aanvraag." }, { status: 400 });
  }

  // Honeypot: bots vullen dit verborgen veld in, mensen niet.
  if (str(body.website)) return NextResponse.json({ ok: true });

  const locale = body.locale === "en" ? "en" : "nl";
  const lead: ContactLead = {
    firstName: str(body.firstName, 80),
    lastName: str(body.lastName, 80),
    email: str(body.email, 160),
    phone: str(body.phone, 40),
    company: str(body.company, 120),
    eventType: str(body.eventType, 60),
    guests: str(body.guests, 40),
    date: str(body.date, 40),
    message: str(body.message, 4000),
    source: str(body.source, 300),
    page: str(body.page, 300),
    locale,
  };

  const nl = locale === "nl";
  const errors: string[] = [];
  if (lead.firstName.length < 1) errors.push(nl ? "Vul uw voornaam in." : "Please enter your first name.");
  if (!EMAIL_RE.test(lead.email)) errors.push(nl ? "Vul een geldig e-mailadres in." : "Please enter a valid email address.");
  if (lead.message.length < 2) errors.push(nl ? "Vertel kort over uw plannen." : "Please tell us briefly about your plans.");
  if (lead.source.length < 2) errors.push(nl ? "Laat ons weten hoe u ons heeft gevonden." : "Please tell us how you found us.");
  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
  }

  try {
    await sendContactNotification(lead);
  } catch (e) {
    console.error("[contact] mail:", e);
    return NextResponse.json(
      {
        error: nl
          ? "Het versturen lukte niet. Mail uw aanvraag naar info@culinair-annonu.com, dan reageren wij dezelfde dag."
          : "Sending failed. Please email info@culinair-annonu.com and we will reply the same day.",
        fallback: "mail",
      },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}
