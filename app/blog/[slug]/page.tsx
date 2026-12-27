import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Content } from "v0-cms/react";
import { getBlogPostSlug, getPublishedBlogPost, getBlogPostTags } from "@/lib/publicBlogs";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { getRelatedServicesForPost } from "@/lib/internalLinks";
import { siteConfig } from "@/lib/siteMetadata";
import JsonLd from "@/app/components/JsonLd";
import { createBreadcrumbJsonLd } from "@/lib/seoMetadata";

interface BlogPost {
  id?: string;
  title: string;
  slug?: string;
  content: string;
  excerpt?: string;
  tags?: string[] | string;
  createdAt: unknown;
  coverImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  source: "firestore" | "cms";
}

function parseBlogDate(value: unknown): Date | null {
  if (value == null) return null;

  let date: Date;

  if (value instanceof Date) {
    date = value;
  } else if (typeof value === "string" || typeof value === "number") {
    date = new Date(value);
  } else if (typeof value === "object") {
    const timestamp = value as {
      toDate?: () => Date;
      seconds?: number;
      _seconds?: number;
    };

    if (typeof timestamp.toDate === "function") {
      const converted = timestamp.toDate();

      if (!(converted instanceof Date)) {
        return null;
      }

      date = converted;
    } else if (typeof timestamp.seconds === "number") {
      date = new Date(timestamp.seconds * 1000);
    } else if (typeof timestamp._seconds === "number") {
      date = new Date(timestamp._seconds * 1000);
    } else {
      return null;
    }
  } else {
    return null;
  }

  return Number.isNaN(date.getTime()) ? null : date;
}

function stripMarkdown(value: string): string {
  return value
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-]+/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPublishedBlogPost(slug);

    if (!post) {
      return {
        title: "Article Not Found | Muhammad Mohsin Shahzad",
        robots: { index: false, follow: false },
      };
    }

    const rawDescription =
      (typeof post.seoDescription === "string" && post.seoDescription.trim()) ||
      post.excerpt ||
      stripMarkdown(post.content || "");

    const description = rawDescription
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const title = post.title?.trim() || "Article";
    const titleWithSuffix = `${title} | Mohsin Shahzad`;
    const metadataCandidate =
      (typeof post.seoTitle === "string" && post.seoTitle.trim()) ||
      (titleWithSuffix.length <= 60 ? titleWithSuffix : title);
    const imageUrl = optimizeCloudinaryImageUrl(
      post.coverImage || `${siteConfig.url}/og-image.png`,
    );
    const tags = getBlogPostTags(post.tags);

    return createSeoMetadata({
      title: metadataCandidate,
      description,
      path: `/blog/${encodeURIComponent(slug)}`,
      image: imageUrl,
      imageAlt: title,
      type: "article",
      keywords: tags.length > 0 ? tags : undefined,
    });
  } catch {
    return {
      title: "Article Unavailable | Muhammad Mohsin Shahzad",
      robots: { index: false, follow: false },
    };
  }
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    return (await getPublishedBlogPost(slug)) as BlogPost | null;
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const postSlug = getBlogPostSlug(post) || slug;
  const postUrl = `${siteConfig.url}/blog/${encodeURIComponent(postSlug)}`;
  const articleDescription = (
    (typeof post.seoDescription === "string" && post.seoDescription.trim()) ||
    post.excerpt ||
    stripMarkdown(post.content || "")
  )
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const publishedDate = parseBlogDate(post.createdAt);
  const datePublished = publishedDate ? publishedDate.toISOString() : undefined;
  const tags = getBlogPostTags(post.tags);
  const relatedServices = getRelatedServicesForPost({ title: post.title, tags: post.tags });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: articleDescription,
    image: optimizeCloudinaryImageUrl(post.coverImage || `${siteConfig.url}/og-image.png`),
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    url: postUrl,
    inLanguage: "en",
    datePublished,
    dateModified: datePublished,
    ...(tags.length > 0 ? { keywords: tags.join(", ") } : {}),
  };

  const breadcrumbSchema = createBreadcrumbJsonLd([
    { name: "Home", url: `${siteConfig.url}/` },
    { name: "Blog", url: `${siteConfig.url}/blog` },
    { name: post.title, url: postUrl },
  ]);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <JsonLd data={[breadcrumbSchema, articleSchema]} />
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="text-2xl font-bold text-gray-900 tracking-tight">
              Muhammad<span className="text-blue-600">.ai</span>
            </Link>
            <Link href="/blog" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
               Back to Blog
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <article>
          <div className="mb-8">
            {publishedDate && (
              <p className="text-sm text-blue-600 font-semibold mb-2">
                {publishedDate.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            )}
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
              {post.title}
            </h1>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {tags.map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Cloudinary Cover Image Preview */}
            {post.coverImage && (
              <div className="mb-10 overflow-hidden rounded-2xl border border-gray-100 shadow-sm bg-gray-50">
                <Image src={optimizeCloudinaryImageUrl(post.coverImage)} alt={post.title} width={1200} height={675} unoptimized sizes="(max-width: 768px) 100vw, 1200px" className="w-full h-auto object-cover max-h-[450px]" />
              </div>
            )}
          </div>

          <hr className="border-gray-100 mb-10" />

          {/* Article Body */}
          {post.source === "cms" ? (
            <Content markdown={post.content} className="cms-article text-gray-700 leading-relaxed" />
          ) : (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6 whitespace-pre-wrap">
              {post.content}
            </div>
          )}
        </article>

        <aside className="mt-14 rounded-2xl border border-gray-200 bg-gray-50 p-6" aria-label="Related services">
          <h2 className="text-lg font-bold text-gray-900">Related services</h2>
          <p className="mt-1 text-sm text-gray-600">
            Need help implementing this in your own project?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 transition-colors hover:border-blue-500 hover:text-blue-600"
              >
                {service.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Contact Muhammad
            </Link>
          </div>
        </aside>

        <div className="mt-16 pt-8 border-t border-gray-100 flex items-center justify-between">
          <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
             Explore More Articles
          </Link>
          <Link href="/" className="text-gray-500 hover:text-gray-900 font-medium text-sm">
            Visit Portfolio Home 
          </Link>
        </div>
      </main>
    </div>
  );
}
