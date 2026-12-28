import "server-only";

import { adminDb } from "@/lib/firebase-admin";

export interface PublicProject {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  screenshots: string[];
  status: string;
  liveUrl: string;
  githubUrl: string;
  tags: string[];
  challenge: string;
  solution: string;
  result: string;
  architecture: string;
  createdAt: string | null;
}

function toText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function slugifyProjectTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((tag): tag is string => typeof tag === "string");
  }

  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }

  return [];
}

function normalizeScreenshots(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.filter((item): item is string => {
    if (typeof item !== "string") return false;

    try {
      return new URL(item).protocol === "https:";
    } catch {
      return false;
    }
  });
}

function normalizeCreatedAt(value: unknown): string | null {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString();
  }

  if (typeof value === "string") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : value;
  }

  if (typeof value !== "object" || value === null) {
    return null;
  }

  if ("toDate" in value && typeof value.toDate === "function") {
    const date = value.toDate();
    return date instanceof Date && !Number.isNaN(date.getTime())
      ? date.toISOString()
      : null;
  }

  if ("seconds" in value && typeof value.seconds === "number") {
    const date = new Date(value.seconds * 1000);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }

  if ("_seconds" in value && typeof value._seconds === "number") {
    const date = new Date(value._seconds * 1000);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }

  return null;
}

function toPublicProject(
  id: string,
  data: FirebaseFirestore.DocumentData
): PublicProject {
  const title = toText(data.title);

  return {
    id,
    title,
    slug: toText(data.slug) || slugifyProjectTitle(title),
    category: toText(data.category),
    description: toText(data.description),
    image: toText(data.image),
    screenshots: normalizeScreenshots(data.screenshots),
    status: toText(data.status),
    liveUrl: toText(data.liveUrl),
    githubUrl: toText(data.githubUrl),
    tags: normalizeTags(data.tags),
    challenge: toText(data.challenge),
    solution: toText(data.solution),
    result: toText(data.result),
    architecture: toText(data.architecture),
    createdAt: normalizeCreatedAt(data.createdAt),
  };
}

const LEGACY_PUBLIC_STATUSES = new Set([
  "Live",
  "In Development",
  "🟢 Live",
  "🟡 In Development",
]);

function isPublishedProject(data: FirebaseFirestore.DocumentData): boolean {
  if (Object.hasOwn(data, "published")) return data.published === true;
  return typeof data.status === "string" && LEGACY_PUBLIC_STATUSES.has(data.status);
}

export async function getPublicProjects(): Promise<PublicProject[]> {
  try {
    const snapshot = await adminDb.collection("projects").get();

    return snapshot.docs
      .filter((document) => isPublishedProject(document.data()))
      .map((document) => toPublicProject(document.id, document.data()))
      .filter((project) => project.title && project.slug);
  } catch (error) {
    console.error(
      "[projects] Firestore projects could not be loaded:",
      error instanceof Error ? error.message : error
    );
    return [];
  }
}

export async function getPublicProjectBySlug(
  slug: string
): Promise<PublicProject | null> {
  const projects = await getPublicProjects();

  return projects.find((project) => project.slug === slug) ?? null;
}
