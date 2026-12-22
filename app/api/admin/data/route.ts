import type { DocumentData } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminDb } from "@/lib/firebase-admin";
import { COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin-auth";

const READ_COLLECTIONS = [
  "messages",
  "contacts",
  "inquiries",
  "crm_leads",
  "projects",
  "reviews",
  "blogs",
  "orders",
] as const;

const DELETE_COLLECTIONS = [
  "messages",
  "contacts",
  "inquiries",
  "crm_leads",
  "blogs",
  "projects",
  "reviews",
  "orders",
] as const;

const MESSAGE_COLLECTIONS = [
  "messages",
  "contacts",
  "inquiries",
] as const;

function parseScreenshotUrls(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length > 12) return null;

  const urls: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || item.length > 2048) return null;

    try {
      const url = new URL(item);
      if (url.protocol !== "https:") return null;
      urls.push(url.toString());
    } catch {
      return null;
    }
  }

  return [...new Set(urls)];
}

async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const results = await Promise.all(
      READ_COLLECTIONS.map(async (collectionName) => {
        const snapshot = await adminDb.collection(collectionName).get();

        return {
          collection: collectionName,
          records: snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
            ...(MESSAGE_COLLECTIONS.some((messageCollection) => messageCollection === collectionName)
              ? { sourceCollection: collectionName }
              : {}),
          })),
        };
      })
    );

    return NextResponse.json({ collections: results });
  } catch (error) {
    console.error("Admin data fetch error:", error);
    return NextResponse.json(
      { error: "Could not fetch admin data." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { collection: collectionName, data } = body ?? {};

    if (
      !["blogs", "projects", "crm_leads"].includes(collectionName) ||
      !data ||
      typeof data !== "object" ||
      Array.isArray(data)
    ) {
      return NextResponse.json(
        { error: "Invalid collection or record data." },
        { status: 400 }
      );
    }

    let safeData: DocumentData = {};

    if (collectionName === "crm_leads") {
      const client = typeof data.client === "string" ? data.client.trim() : "";
      const stage = typeof data.stage === "string" ? data.stage.trim() : "";
      const email = typeof data.email === "string" ? data.email.trim() : "";
      const value = typeof data.value === "string" || typeof data.value === "number"
        ? data.value
        : "";
      const notes = typeof data.notes === "string" ? data.notes.trim() : "";

      if (!client || !stage) {
        return NextResponse.json(
          { error: "Client name and lead stage are required." },
          { status: 400 }
        );
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json(
          { error: "Please provide a valid email address." },
          { status: 400 }
        );
      }

      safeData = {
        client,
        stage,
        value,
        email,
        notes,
        createdAt: new Date().toISOString(),
      };
    } else {
      if (collectionName === "blogs") {
        const title = typeof data.title === "string" ? data.title.trim() : "";
        const slugify = (value: string) =>
          value.toLowerCase().trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        if (!title) {
          return NextResponse.json(
            { error: "Blog title is required." },
            { status: 400 }
          );
        }

        safeData = Object.fromEntries(
          Object.entries(data).filter(([key]) =>
            ["title", "slug", "image", "tags", "excerpt", "content", "published"].includes(key)
          )
        );
        safeData.title = title;
        safeData.slug =
          typeof data.slug === "string" && slugify(data.slug)
            ? slugify(data.slug)
            : slugify(title);
        safeData.createdAt = new Date().toISOString();
      } else {
        const title = typeof data.title === "string" ? data.title.trim() : "";

        if (!title) {
          return NextResponse.json(
            { error: "Project title is required." },
            { status: 400 }
          );
        }

        const slugify = (value: string) =>
          value.toLowerCase().trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        safeData = Object.fromEntries(
          Object.entries(data).filter(([key]) =>
            [
              "title", "slug", "category", "description", "image", "screenshots", "status",
              "challenge", "solution", "result", "liveUrl", "githubUrl", "tags"
            ].includes(key)
          )
        );

        safeData.title = title;
        safeData.slug =
          typeof data.slug === "string" && slugify(data.slug)
            ? slugify(data.slug)
            : slugify(title);
        safeData.createdAt = new Date().toISOString();
      }

      if (collectionName === "projects" && Object.hasOwn(data, "screenshots")) {
        const screenshots = parseScreenshotUrls(data.screenshots);
        if (!screenshots) {
          return NextResponse.json(
            { error: "Screenshots must be HTTPS URLs (up to 12)." },
            { status: 400 }
          );
        }
        safeData.screenshots = screenshots;
      }

      if (Object.keys(safeData).length === 0) {
        return NextResponse.json(
          { error: "No valid record fields provided." },
          { status: 400 }
        );
      }
    }

    const document = await adminDb.collection(collectionName).add(safeData);

    return NextResponse.json(
      { id: document.id, ...safeData },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin record creation error:", error);
    return NextResponse.json(
      { error: "Could not create record." },
      { status: 500 }
    );
  }
}
export async function PATCH(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { collection: collectionName, id, status, approved, data, paymentStatus } = body ?? {};

    if (typeof id !== "string" || !id.trim()) {
      return NextResponse.json(
        { error: "Invalid record ID." },
        { status: 400 }
      );
    }

    // Manual CRM lead updates
    if (collectionName === "crm_leads") {
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        return NextResponse.json(
          { error: "Invalid CRM lead data." },
          { status: 400 }
        );
      }

      const allowedFields = ["client", "email", "stage", "value", "notes"];
      const safeData = Object.fromEntries(
        Object.entries(data).filter(([key]) => allowedFields.includes(key))
      );

      if (Object.keys(safeData).length === 0) {
        return NextResponse.json(
          { error: "No valid CRM fields provided." },
          { status: 400 }
        );
      }

      if (
        safeData.client !== undefined &&
        (typeof safeData.client !== "string" || !safeData.client.trim())
      ) {
        return NextResponse.json(
          { error: "Client name cannot be empty." },
          { status: 400 }
        );
      }

      if (
        safeData.stage !== undefined &&
        (typeof safeData.stage !== "string" || !safeData.stage.trim())
      ) {
        return NextResponse.json(
          { error: "Lead stage cannot be empty." },
          { status: 400 }
        );
      }

      if (
        safeData.email !== undefined &&
        typeof safeData.email !== "string"
      ) {
        return NextResponse.json(
          { error: "Invalid email address." },
          { status: 400 }
        );
      }

      if (
        typeof safeData.email === "string" &&
        safeData.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeData.email.trim())
      ) {
        return NextResponse.json(
          { error: "Please provide a valid email address." },
          { status: 400 }
        );
      }

      if (
        safeData.value !== undefined &&
        typeof safeData.value !== "string" &&
        typeof safeData.value !== "number"
      ) {
        return NextResponse.json(
          { error: "Invalid lead value." },
          { status: 400 }
        );
      }

      if (
        safeData.notes !== undefined &&
        typeof safeData.notes !== "string"
      ) {
        return NextResponse.json(
          { error: "Invalid lead notes." },
          { status: 400 }
        );
      }

      for (const key of Object.keys(safeData)) {
        if (typeof safeData[key] === "string") {
          safeData[key] = safeData[key].trim();
        }
      }

      const document = adminDb.collection("crm_leads").doc(id);
      const snapshot = await document.get();

      if (!snapshot.exists) {
        return NextResponse.json(
          { error: "CRM lead not found." },
          { status: 404 }
        );
      }

      await document.update(safeData);

      return NextResponse.json({
        success: true,
        id,
        collection: "crm_leads",
        updated: safeData,
      });
    }

    // Blog and Case Study updates
    if (collectionName === "blogs" || collectionName === "projects") {
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        return NextResponse.json(
          { error: "Invalid record data." },
          { status: 400 }
        );
      }

      const allowedFields: string[] = collectionName === "blogs"
        ? ["title", "slug", "image", "tags", "excerpt", "content", "published"]
        : [
            "title", "slug", "category", "description", "image", "screenshots", "status",
            "challenge", "solution", "result", "liveUrl", "githubUrl", "tags"
          ];

      const safeData = Object.fromEntries(
        Object.entries(data).filter(([key]) => allowedFields.includes(key))
      );

      if (collectionName === "blogs") {
        const slugify = (value: string) =>
          value.toLowerCase().trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        if (typeof safeData.title === "string") {
          safeData.title = safeData.title.trim();
          if (!safeData.title) {
            return NextResponse.json(
              { error: "Blog title cannot be empty." },
              { status: 400 }
            );
          }
        }

        if (typeof safeData.slug === "string") {
          const source = safeData.slug.trim() ||
            (typeof safeData.title === "string" ? safeData.title : "");
          safeData.slug = slugify(source);
        }

        if (
          safeData.published !== undefined &&
          typeof safeData.published !== "boolean"
        ) {
          return NextResponse.json(
            { error: "Published must be a boolean." },
            { status: 400 }
          );
        }
      }

      if (collectionName === "projects" && Object.hasOwn(safeData, "screenshots")) {
        const screenshots = parseScreenshotUrls(safeData.screenshots);
        if (!screenshots) {
          return NextResponse.json(
            { error: "Screenshots must be HTTPS URLs (up to 12)." },
            { status: 400 }
          );
        }
        safeData.screenshots = screenshots;
      }

      if (Object.keys(safeData).length === 0) {
        return NextResponse.json(
          { error: "No valid fields provided for update." },
          { status: 400 }
        );
      }

      const document = adminDb.collection(collectionName).doc(id);
      const snapshot = await document.get();

      if (!snapshot.exists) {
        return NextResponse.json(
          { error: "Record not found." },
          { status: 404 }
        );
      }

      await document.update(safeData);

      return NextResponse.json({
        success: true,
        id,
        collection: collectionName,
        data: safeData
      });
    }

    // Order status and payment status updates
    if (collectionName === "orders") {
      const allowedOrderStatuses = [
        "Pending",
        "In Progress",
        "In Review",
        "Completed",
        "Cancelled",
      ];

      const allowedPaymentStatuses = [
        "pending_verification",
        "verified",
        "failed",
      ];

      const updateData: Record<string, string> = {};

      if (status !== undefined) {
        if (!allowedOrderStatuses.includes(status)) {
          return NextResponse.json(
            { error: "Invalid order status." },
            { status: 400 }
          );
        }

        updateData.status = status;
      }

      if (paymentStatus !== undefined) {
        if (!allowedPaymentStatuses.includes(paymentStatus)) {
          return NextResponse.json(
            { error: "Invalid payment status." },
            { status: 400 }
          );
        }

        updateData["payment.status"] = paymentStatus;
      }

      if (Object.keys(updateData).length === 0) {
        return NextResponse.json(
          { error: "No valid order updates provided." },
          { status: 400 }
        );
      }

      const document = adminDb.collection("orders").doc(id);
      const snapshot = await document.get();

      if (!snapshot.exists) {
        return NextResponse.json(
          { error: "Order not found." },
          { status: 404 }
        );
      }

      await document.update(updateData);

      return NextResponse.json({
        success: true,
        id,
        collection: "orders",
        updated: updateData,
      });
    }
    // Review approval update
    if (collectionName === "reviews") {
      if (typeof approved !== "boolean") {
        return NextResponse.json(
          { error: "Review approval must be true or false." },
          { status: 400 }
        );
      }

      const document = adminDb.collection("reviews").doc(id);
      const snapshot = await document.get();

      if (!snapshot.exists) {
        return NextResponse.json(
          { error: "Review not found." },
          { status: 404 }
        );
      }

      await document.update({ approved });

      return NextResponse.json({ success: true, approved });
    }

    // Existing message status update
    if (
      !MESSAGE_COLLECTIONS.includes(collectionName) ||
      !["Read", "New"].includes(status)
    ) {
      return NextResponse.json(
        { error: "Invalid message update." },
        { status: 400 }
      );
    }

    const document = adminDb.collection(collectionName).doc(id);
    const snapshot = await document.get();

    if (!snapshot.exists) {
      return NextResponse.json(
        { error: "Message not found." },
        { status: 404 }
      );
    }

    await document.update({ status });

    return NextResponse.json({ success: true, status });
  } catch (error) {
    console.error("Admin record update error:", error);
    return NextResponse.json(
      { error: "Could not update record." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { collection: collectionName, id } = body ?? {};

    if (
      !DELETE_COLLECTIONS.includes(collectionName) ||
      typeof id !== "string" ||
      !id.trim()
    ) {
      return NextResponse.json(
        { error: "Invalid delete request." },
        { status: 400 }
      );
    }

    const document = adminDb.collection(collectionName).doc(id);
    const snapshot = await document.get();

    if (!snapshot.exists) {
      return NextResponse.json(
        { error: "Record not found." },
        { status: 404 }
      );
    }

    await document.delete();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin record deletion error:", error);
    return NextResponse.json(
      { error: "Could not delete record." },
      { status: 500 }
    );
  }
}





