import "server-only";

import { adminDb } from "@/lib/firebase-admin";

export interface PublicBlogPost {
  id: string;
  title?: string;
  slug?: string;
  content?: string;
  excerpt?: string;
  tags?: string[] | string;
  published?: boolean;
  createdAt?: unknown;
  image?: string;
  coverImage?: string;
  [key: string]: unknown;
}

export async function getPublishedBlogs(): Promise<PublicBlogPost[]> {
  const snapshot = await adminDb
    .collection("blogs")
    .where("published", "==", true)
    .get();

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as PublicBlogPost[];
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
    return {
      id: document.id,
      ...document.data(),
    } as PublicBlogPost;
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