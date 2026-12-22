import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const recipient = "mohsinshahzad4142@gmail.com";
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 5;
const submissionsByIp = new Map<string, number[]>();

function rateLimit(ip: string, now: number) {
  const recent = (submissionsByIp.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < rateLimitWindowMs,
  );

  if (recent.length >= rateLimitMax) {
    submissionsByIp.set(ip, recent);
    return false;
  }

  recent.push(now);
  submissionsByIp.set(ip, recent);
  return true;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const { name, email, message, honeypot } = body as Record<string, unknown>;

    // Treat a filled honeypot like a successful submission without storing or notifying.
    if (typeof honeypot === "string" && honeypot.trim()) {
      return NextResponse.json({ success: true, message: "Your message has been received." });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      !isValidEmail(cleanEmail) ||
      cleanMessage.length > 2000
    ) {
      return NextResponse.json(
        { error: "Please check your details and try again." },
        { status: 400 },
      );
    }

    const ip = request.headers.get("x-real-ip") ?? "unknown";
    const now = Date.now();
    if (!rateLimit(ip, now)) {
      return NextResponse.json(
        { error: "Too many messages. Please try again later." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(rateLimitWindowMs / 1000)) } },
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseServiceRoleKey) {
      return NextResponse.json(
        { error: "Contact storage is not configured yet. Please try again later." },
        { status: 503 },
      );
    }

    const supabaseOrigin = new URL(supabaseUrl);
    if (supabaseOrigin.protocol !== "https:") {
      return NextResponse.json({ error: "Contact storage is not configured securely." }, { status: 503 });
    }

    const saveResponse = await fetch(`${supabaseOrigin.origin}/rest/v1/contact_messages`, {
      method: "POST",
      headers: {
        apikey: supabaseServiceRoleKey,
        Authorization: `Bearer ${supabaseServiceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        status: "New",
      }),
      cache: "no-store",
    });

    if (!saveResponse.ok) {
      console.error("Supabase contact insert failed with status:", saveResponse.status);
      return NextResponse.json(
        { error: "Unable to save your message right now. Please try again later." },
        { status: 502 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error("Contact message saved, but email notification is not configured.");
      return NextResponse.json({
        success: true,
        message: "Your message was saved, but the email notification could not be sent.",
        notificationSent: false,
      });
    }

    const { error: emailError } = await new Resend(resendApiKey).emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: recipient,
      replyTo: cleanEmail,
      subject: `New Portfolio Message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
    });

    if (emailError) {
      console.error("Contact notification email failed:", emailError.message);
      return NextResponse.json({
        success: true,
        message: "Your message was saved, but the email notification could not be sent.",
        notificationSent: false,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been received. Thank you for reaching out!",
      notificationSent: true,
    });
  } catch (error) {
    console.error("Contact route failed:", error);
    return NextResponse.json(
      { error: "Server error. Please try again later." },
      { status: 500 },
    );
  }
}
