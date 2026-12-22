import { NextResponse } from "next/server";
import { Resend } from "resend";
import { adminDb } from "@/lib/firebase-admin";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const recipient = "mohsinshahzad4142@gmail.com";
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 5;
const maxRequestBytes = 16 * 1024;

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > maxRequestBytes) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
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

    const rateLimit = await checkRateLimit({
      headers: request.headers,
      scope: "contact-form",
      limit: rateLimitMax,
      windowMs: rateLimitWindowMs,
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many messages. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
      );
    }

    await adminDb.collection("messages").add({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      status: "New",
      createdAt: new Date().toISOString(),
    });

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
      { error: "Unable to send your message right now. Please try again later." },
      { status: 500 },
    );
  }
}
