import "server-only";

import { adminDb } from "@/lib/firebase-admin";
import { cms } from "@/lib/cms";

export interface PublicBlogPost {
  id: string;
  title?: string;
  slug?: string;
  content?: string;
  excerpt?: string;
  tags?: string[] | string;
  published: true;
  createdAt?: unknown;
  image?: string;
  coverImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  source: "firestore" | "cms";
}

type CmsBlogEntry = {
  slug: string;
  body: string;
  data: {
    title: string;
    description?: string;
    date?: string;
    status?: "draft" | "published";
    tags?: string[];
    image?: string;
    seoTitle?: string;
    seoDescription?: string;
  };
};

function toPublicBlogPost(
  id: string,
  data: FirebaseFirestore.DocumentData
): PublicBlogPost {
  return {
    id,
    title: typeof data.title === "string" ? data.title : undefined,
    slug: typeof data.slug === "string" ? data.slug : undefined,
    content: typeof data.content === "string" ? data.content : undefined,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : undefined,
    tags:
      typeof data.tags === "string"
        ? data.tags
        : Array.isArray(data.tags)
          ? data.tags.filter((tag): tag is string => typeof tag === "string")
          : undefined,
    published: true,
    createdAt: data.createdAt,
    image: typeof data.image === "string" ? data.image : undefined,
    coverImage: typeof data.coverImage === "string" ? data.coverImage : undefined,
    seoTitle: typeof data.seoTitle === "string" ? data.seoTitle : undefined,
    seoDescription:
      typeof data.seoDescription === "string" ? data.seoDescription : undefined,
    source: "firestore",
  };
}

function toCmsBlogPost(entry: CmsBlogEntry): PublicBlogPost {
  const description = entry.data.description?.trim() || undefined;

  return {
    id: `cms-${entry.slug}`,
    title: entry.data.title,
    slug: entry.slug,
    content: entry.body,
    excerpt: description,
    tags: entry.data.tags,
    published: true,
    createdAt: entry.data.date,
    image: entry.data.image,
    coverImage: entry.data.image,
    seoTitle: entry.data.seoTitle,
    seoDescription: entry.data.seoDescription?.trim() || description,
    source: "cms",
  };
}

export function getBlogPostSlug(post: { id?: string; slug?: string; title?: string }): string {
  const explicitSlug = typeof post.slug === "string" ? post.slug.trim() : "";
  if (explicitSlug) return explicitSlug;

  const derived = post.title
    ?.toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return derived || post.id || "";
}

function isFirestoreConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  );
}

async function getFirestorePublishedBlogs(): Promise<PublicBlogPost[]> {
  if (!isFirestoreConfigured()) return [];

  try {
    const snapshot = await adminDb
      .collection("blogs")
      .where("published", "==", true)
      .get();

    return snapshot.docs.map((document) =>
      toPublicBlogPost(document.id, document.data())
    );
  } catch (error) {
    console.error(
      "[blog] Firestore posts could not be loaded:",
      error instanceof Error ? error.message : error
    );
    return [];
  }
}

async function getCmsBlogEntries(): Promise<CmsBlogEntry[]> {
  try {
    const entries = await cms.getEntries("blog");
    return entries as unknown as CmsBlogEntry[];
  } catch (error) {
    console.error(
      "[blog] CMS blog entries could not be loaded:",
      error instanceof Error ? error.message : error
    );
    return [];
  }
}

export async function getPublishedBlogs(): Promise<PublicBlogPost[]> {
  const [firestorePosts, cmsEntries] = await Promise.all([
    getFirestorePublishedBlogs(),
    getCmsBlogEntries(),
  ]);

  const seenSlugs = new Set(firestorePosts.map((post) => getBlogPostSlug(post).toLowerCase()));
  const cmsPosts = cmsEntries
    .filter((entry) => entry.data.status === "published")
    .map(toCmsBlogPost)
    .filter((post) => {
      const slug = getBlogPostSlug(post).toLowerCase();
      if (!slug || seenSlugs.has(slug)) return false;
      seenSlugs.add(slug);
      return true;
    });

  return [...firestorePosts, ...cmsPosts];
}

export async function getPublishedBlogPost(
  slug: string
): Promise<PublicBlogPost | null> {
  let normalized = slug.trim().toLowerCase();
  try {
    normalized = decodeURIComponent(normalized);
  } catch {
    // Keep the raw value when it is not valid URI encoding.
  }

  const posts = await getPublishedBlogs();

  return (
    posts.find((post) => {
      const postSlug = getBlogPostSlug(post).toLowerCase();
      const rawSlug = (post.slug ?? "").toLowerCase();
      return postSlug === normalized || rawSlug === normalized;
    }) ?? null
  );
}

export function getBlogPostTags(tags: PublicBlogPost["tags"]): string[] {
  if (Array.isArray(tags)) return tags.filter(Boolean).map((tag) => tag.trim()).filter(Boolean);
  if (typeof tags === "string") {
    return tags.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}

export async function getRelatedPublishedPosts(
  tags: string[],
  limit = 3
): Promise<PublicBlogPost[]> {
  const wanted = new Set(tags.map((tag) => tag.toLowerCase()));
  if (wanted.size === 0) return [];

  const posts = await getPublishedBlogs();
  const matches = posts.filter((post) =>
    getBlogPostTags(post.tags).some((tag) => wanted.has(tag.toLowerCase()))
  );

  return matches.slice(0, limit);
}
