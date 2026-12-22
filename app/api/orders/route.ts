import { NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const SERVICES: Record<string, { title: string; packages: Record<string, number> }> = {
  fullstack: {
    title: "Full Stack Web Development",
    packages: {
      Starter: 299,
      Professional: 699,
      "Custom Application": 1299,
    },
  },
  saas: {
    title: "SaaS & Dashboard Development",
    packages: {
      "Starter Dashboard": 499,
      "SaaS MVP": 999,
      "Advanced SaaS": 1899,
    },
  },
  wordpress: {
    title: "WordPress Development",
    packages: {
      "Landing Page": 149,
      "Business Website": 299,
      "Custom WordPress": 599,
    },
  },
  ecommerce: {
    title: "eCommerce Store Development",
    packages: {
      "Starter Store": 349,
      "Professional Store": 749,
      "Custom eCommerce": 1499,
    },
  },
  api: {
    title: "Backend & API Development",
    packages: {
      "Basic API": 199,
      "Advanced Backend": 499,
      "Microservices & Scaling": 999,
    },
  },
  optimization: {
    title: "Website Performance & SEO",
    packages: {
      "Basic Speed Fix": 99,
      "Advanced Optimization": 199,
      "Full SEO & Performance": 399,
    },
  },
  ai: {
    title: "AI-Powered Web Applications",
    packages: {
      "AI Integration": 399,
      "AI SaaS Tool": 899,
      "Custom AI Agent": 1599,
    },
  },
};

const ADDONS: Record<string, { label: string; price: number }> = {
  page: { label: "Additional Page", price: 50 },
  dashboard: { label: "Admin Dashboard", price: 150 },
  gateway: { label: "Payment Gateway Integration", price: 100 },
  auth: { label: "Advanced Authentication", price: 100 },
  deploy: { label: "Priority Cloud Deployment", price: 50 },
  seo: { label: "Technical SEO Optimization", price: 100 },
  support: { label: "30 Days Extended Support", price: 100 },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.trim();
  if (!cleaned || cleaned.length > maxLength) return null;
  return cleaned;
}

export async function POST(request: Request) {
  try {
    const rateLimit = await checkRateLimit({
      headers: request.headers,
      scope: "order-submit",
      limit: 5,
      windowMs: 15 * 60 * 1_000,
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many order submissions. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
        }
      );
    }

    const bodyText = await request.text();

    if (bodyText.length > 20000) {
      return NextResponse.json(
        { success: false, error: "Request is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(bodyText);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid request data." },
        { status: 400 }
      );
    }

    if (!isRecord(body)) {
      return NextResponse.json(
        { success: false, error: "Invalid order data." },
        { status: 400 }
      );
    }

    const clientName = cleanString(body.clientName, 100);
    const clientEmail = cleanString(body.clientEmail, 150);
    const clientCompany =
      typeof body.clientCompany === "string"
        ? body.clientCompany.trim().slice(0, 150)
        : "";
    const clientCountry =
      typeof body.clientCountry === "string"
        ? body.clientCountry.trim().slice(0, 100)
        : "";
    const projectTitle =
      typeof body.projectTitle === "string"
        ? body.projectTitle.trim().slice(0, 150)
        : "";
    const projectDesc =
      typeof body.projectDesc === "string"
        ? body.projectDesc.trim().slice(0, 3000)
        : "";

    if (!clientName || !clientEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name and email address." },
        { status: 400 }
      );
    }

    const serviceId = cleanString(body.serviceId, 50);
    const packageName = cleanString(body.packageName, 100);
    const service = serviceId ? SERVICES[serviceId] : undefined;
    const packagePrice =
      service && packageName ? service.packages[packageName] : undefined;

    if (!service || !packageName || packagePrice === undefined) {
      return NextResponse.json(
        { success: false, error: "Invalid service or package selection." },
        { status: 400 }
      );
    }

    if (
      body.clientType !== "local" &&
      body.clientType !== "international"
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid client type." },
        { status: 400 }
      );
    }

    const clientType = body.clientType;
    const paymentMethod = body.paymentMethod;

    if (
      clientType === "local" &&
      !["bank", "jazzcash", "easypaisa"].includes(String(paymentMethod))
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid local payment method." },
        { status: 400 }
      );
    }

    if (
      clientType === "international" &&
      paymentMethod !== "bank"
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid international payment method." },
        { status: 400 }
      );
    }

    const selectedAddons = body.selectedAddons;

    if (
      !Array.isArray(selectedAddons) ||
      selectedAddons.length > Object.keys(ADDONS).length ||
      !selectedAddons.every(
        (id) => typeof id === "string" && Object.prototype.hasOwnProperty.call(ADDONS, id)
      ) ||
      new Set(selectedAddons).size !== selectedAddons.length
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid add-on selection." },
        { status: 400 }
      );
    }

    const normalizedAddons = selectedAddons.map((id: string) => ({
      id,
      label: ADDONS[id].label,
      price: ADDONS[id].price,
    }));

    const addonsTotal = normalizedAddons.reduce(
      (sum, addon) => sum + addon.price,
      0
    );

    const totalPrice = packagePrice + addonsTotal;
    const currency = clientType === "international" ? "USD" : "PKR";
    const generatedOrderId = `ORD-${randomInt(100000, 1000000)}`;

    const orderPayload = {
      orderId: generatedOrderId,
      createdAt: FieldValue.serverTimestamp(),

      name: clientName,
      fullName: clientName,
      clientName,
      customerName: clientName,

      email: clientEmail,
      clientEmail,
      contact: clientEmail,

      service: service.title,
      serviceTitle: service.title,
      serviceId,

      total: totalPrice,
      totalAmount: totalPrice,
      amount: totalPrice,
      price: totalPrice,

      status: "Pending",

      client: {
        fullName: clientName,
        email: clientEmail,
        company: clientCompany,
        country:
          clientCountry ||
          (clientType === "international" ? "International" : "PK"),
      },

      packageSelected: packageName,
      packagePrice,
      selectedAddons: selectedAddons,
      currency,

      projectDetails: {
        title: projectTitle,
        description: projectDesc,
      },

      payment: {
        method: paymentMethod,
        status: "pending_verification",
        trxId: "",
      },
    };

    const docRef = await adminDb.collection("orders").add(orderPayload);

    return NextResponse.json({
      success: true,
      id: docRef.id,
      orderId: generatedOrderId,
      totalPrice,
      currency,
    });
  } catch (error) {
    console.error("Order creation error:", error);

    return NextResponse.json(
      { success: false, error: "Unable to save the order. Please try again." },
      { status: 500 }
    );
  }
}

