import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { Resend } from "resend";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message, honeypot } = await req.json();

    // Honeypot protection
    if (honeypot) {
      return NextResponse.json(
        { error: "Spam detected." },
        { status: 403 }
      );
    }

    // Required fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    // Length validation
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 150 ||
      cleanMessage.length > 2000
    ) {
      return NextResponse.json(
        { error: "Input exceeds maximum length." },
        { status: 400 }
      );
    }

    // Save message using Firebase Admin SDK (server-side)
    const docRef = await adminDb.collection("messages").add({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      status: "New",
      createdAt: FieldValue.serverTimestamp(),
    });

    console.log("Contact message saved:", docRef.id);

    // Email notification
    if (process.env.RESEND_API_KEY) {
      try {
        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: "mohsinshahzad4142@gmail.com",
          subject: `New Portfolio Lead from ${cleanName}`,
          text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nMessage: ${cleanMessage}`,
        });
      } catch (emailError) {
        console.error("Email Error:", emailError);
      }
    }

    // WhatsApp notification
    if (process.env.WHATSAPP_API_KEY) {
      try {
        const whatsappMessage =
          `New Portfolio Lead!\n\nName: ${cleanName}\nEmail: ${cleanEmail}\nMessage: ${cleanMessage}`;

        const whatsappUrl =
          `https://api.callmebot.com/whatsapp.php?phone=923464301992&text=${encodeURIComponent(whatsappMessage)}&apikey=${process.env.WHATSAPP_API_KEY}`;

        await fetch(whatsappUrl);
      } catch (whatsappError) {
        console.error("WhatsApp Error:", whatsappError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been received!",
      id: docRef.id,
    });
  } catch (error) {
    console.error("Contact Route Error:", error);

    return NextResponse.json(
      { error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
