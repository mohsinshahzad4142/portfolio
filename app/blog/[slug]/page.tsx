import { getPublishedBlogPost } from "@/lib/publicBlogs";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary";
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from "next/image";
import { notFound } from 'next/navigation';
import { ogImage } from "@/lib/seo";

interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  tags?: string[] | string;
  createdAt: unknown;
  coverImage?: string;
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

type Props = {
  params: Promise<{ slug: string }>;
};

// 1. Dynamic Metadata & OpenGraph Tags (2026 Best Practices for SEO & Social Sharing)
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
      post.excerpt || post.content || "Read the latest article by Muhammad Mohsin Shahzad.";

    const description = rawDescription
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160);

    const title = post.title?.trim() || "Article";
    const metadataTitle =
      title === "Building Modern Web Applications in 2026: Full Stack Development Guide"
        ? "Modern Web App Development in 2026 | Full Stack Guide"
        : title.length <= 30
          ? `${title} | Muhammad Mohsin Shahzad`
          : title;
    const canonical =
      `https://mohsinshahzad.vercel.app/blog/${encodeURIComponent(slug)}`;

    const imageUrl =
      optimizeCloudinaryImageUrl(post.coverImage || ogImage.url);

    return {
      title: metadataTitle,
      description,
      robots: {
        index: true,
        follow: true,
      },
      alternates: {
        canonical,
      },
      openGraph: {
        title: metadataTitle,
        description,
        url: canonical,
        siteName: "Muhammad Mohsin Shahzad Portfolio",
        images: [
          {
            url: imageUrl,

            alt: title,
          },
        ],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: metadataTitle,
        description,
        images: [imageUrl],
      },
    };
  } catch (error) {
    console.error("Error generating blog metadata:", error);

    return {
      title: "Article Unavailable | Muhammad Mohsin Shahzad",
      robots: { index: false, follow: false },
    };
  }
}
// 2. Fetch Blog Post Data on Server
async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    return await getPublishedBlogPost(slug) as BlogPost | null;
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

  const articleDescription = (post.excerpt || post.content || "Read the latest article by Muhammad Mohsin Shahzad.")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  const publishedDate = parseBlogDate(post.createdAt);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: articleDescription,
    image: optimizeCloudinaryImageUrl(post.coverImage || "https://mohsinshahzad.vercel.app/mohsin2.webp"),
    author: { "@id": "https://mohsinshahzad.vercel.app/#person" },
    publisher: { "@id": "https://mohsinshahzad.vercel.app/#person" },
    mainEntityOfPage: `https://mohsinshahzad.vercel.app/blog/${encodeURIComponent(slug)}`,
    datePublished: publishedDate && !Number.isNaN(publishedDate.getTime())
      ? publishedDate.toISOString()
      : undefined,
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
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
        <div className="mb-8">
          {publishedDate && (
            <p className="text-sm text-blue-600 font-semibold mb-2">
              {publishedDate.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          )}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
            {post.title}
          </h1>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {(Array.isArray(post.tags)
                ? post.tags
                : typeof post.tags === "string"
                  ? post.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
                  : []
              ).map((tag: string, idx: number) => (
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
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6 whitespace-pre-wrap">
          {post.content}
        </div>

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
