import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;
const MAX_FIELD_LENGTHS = { clientName: 100, serviceTitle: 160, projectDetails: 4_000 } as const;
type AIAction = "summarize" | "reply" | "proposal";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getOptionalText(value: unknown, fallback: string, maxLength: number): string | null {
  if (value === undefined) return fallback;
  if (typeof value !== "string" || value.length > maxLength) return null;
  return value.trim();
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ success: false, error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    const bodyText = await request.text();
    if (Buffer.byteLength(bodyText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ success: false, error: "Request is too large." }, { status: 413 });
    }
    body = JSON.parse(bodyText);
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request data." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ success: false, error: "Invalid request data." }, { status: 400 });
  }

  const rawAction = body.action ?? "summarize";
  if (rawAction !== "summarize" && rawAction !== "reply" && rawAction !== "proposal") {
    return NextResponse.json({ success: false, error: "Invalid action." }, { status: 400 });
  }
  const action: AIAction = rawAction;
  const clientName = getOptionalText(body.clientName, "Client", MAX_FIELD_LENGTHS.clientName);
  const serviceTitle = getOptionalText(body.serviceTitle, "Web Development", MAX_FIELD_LENGTHS.serviceTitle);
  const projectDetails = getOptionalText(body.projectDetails, "", MAX_FIELD_LENGTHS.projectDetails);
  if (clientName === null || serviceTitle === null || projectDetails === null) {
    return NextResponse.json({ success: false, error: "One or more fields are invalid or too long." }, { status: 400 });
  }

  let rateLimit;
  try {
    rateLimit = await checkRateLimit({
      headers: request.headers,
      scope: "ai-assistant",
      limit: 8,
      windowMs: 10 * 60 * 1_000,
    });
  } catch {
    return NextResponse.json({ success: false, error: "The assistant is temporarily unavailable." }, { status: 503 });
  }
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ success: false, error: "The assistant is not configured." }, { status: 503 });
  }

  const prompt = action === "summarize"
    ? `Summarize the following client project requirements into clear bullet points. Identify the core requirements, objective, and expected deliverables.\n\nService: ${serviceTitle}\nProject Details: ${projectDetails}`
    : action === "reply"
      ? `Draft a professional, friendly client response on behalf of Mohsin Shahzad.\n\nClient: ${clientName}\nService: ${serviceTitle}\nProject Details: ${projectDetails}\n\nKeep the response clear, polite, and concise.`
      : `Write a complete, professional client project proposal on behalf of Mohsin Shahzad.\n\nClient: ${clientName}\nProject: ${serviceTitle}\nProject Requirements:\n${projectDetails}\n\nInclude sections for overview, requirements, scope, approach, deliverables, timeline, investment, and next steps. Do not invent prices, deadlines, guarantees, or technical requirements. If timeline or investment details are missing, write that they are to be confirmed after scope approval. Do not claim client approval. End with: Best regards, Mohsin Shahzad.`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama-3.2-3b-preview",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });

    if (!response.ok) {
      return NextResponse.json({ success: false, error: "The assistant provider is unavailable." }, { status: 502 });
    }

    const data = await response.json() as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    const result = data.choices?.[0]?.message?.content;
    if (typeof result !== "string" || !result.trim()) {
      return NextResponse.json({ success: false, error: "The assistant returned no result." }, { status: 502 });
    }

    return NextResponse.json({ success: true, result: result.trim() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ success: false, error: "The assistant is temporarily unavailable." }, { status: 502 });
  }
}
