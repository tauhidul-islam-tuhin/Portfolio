import { NextResponse } from "next/server";

/**
 * Contact form -> email.
 * Submissions are forwarded to Tuhin's inbox via FormSubmit
 * (no API key needed; the first submission triggers a one-time
 * activation email to the destination inbox).
 * Destination can be changed with the CONTACT_FORM_EMAIL env var
 * in Vercel without touching code.
 */
const DESTINATION_EMAIL =
  process.env.CONTACT_FORM_EMAIL || "tauhidadexpert@gmail.com";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const website = String(body.website ?? "").trim();
  const message = String(body.message ?? "").trim();
  const honeypot = String(body.company ?? "").trim();

  // Spam trap: real visitors never fill the hidden field.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 10
  ) {
    return NextResponse.json(
      { error: "Please fill in your name, a valid email and a message." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(DESTINATION_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          // FormSubmit checks the origin/referer of the submitting site.
          Origin: "https://www.tauhid.me",
          Referer: "https://www.tauhid.me/",
        },
        body: JSON.stringify({
          name,
          email,
          website: website || "Not provided",
          message,
          _subject: `New website lead from ${name} — tauhid.me`,
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    const result = (await response.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;

    if (!response.ok || String(result?.success) !== "true") {
      return NextResponse.json(
        {
          error:
            result?.message ||
            "Message could not be sent right now. Please email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Message could not be sent right now. Please email directly." },
      { status: 502 }
    );
  }
}
