import "server-only";

import { adminDb } from "@/lib/firebase-admin";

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
}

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
  };
}

export async function getPublishedBlogs(): Promise<PublicBlogPost[]> {
  const snapshot = await adminDb
    .collection("blogs")
    .where("published", "==", true)
    .get();

  return snapshot.docs.map((document) =>
    toPublicBlogPost(document.id, document.data())
  );
}

export async function getPublishedBlogPost(
  slug: string
): Promise<PublicBlogPost | null> {
  const snapshot = await adminDb
    .collection("blogs")
    .where("slug", "==", slug)
    .where("published", "==", true)
    .limit(1)
    .get();

  if (!snapshot.empty) {
    const document = snapshot.docs[0];
    return toPublicBlogPost(document.id, document.data());
  }

  const publishedBlogs = await getPublishedBlogs();

  return publishedBlogs.find((blog) => {
    const fallbackSlug =
      blog.slug ||
      blog.title
        ?.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") ||
      blog.id;

    return fallbackSlug === slug;
  }) ?? null;
}
