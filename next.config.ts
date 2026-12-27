import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/**": ["./.v0-cms/**/*.md"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
    ];
  },
  async redirects() {
    return [
      // مثال کے طور پر: اگر کوئی پرانا index.html کھولے تو وہ نئے ہوم پیج پر 301 ری ڈائریکٹ ہو جائے
      {
        source: '/index.html',
        destination: '/',
        permanent: true, // یہ 301 پرمیننٹ ری ڈائریکٹ ہے جو SEO کے لیے بہترین ہے
      },
      // Duplicate URLs consolidated to the canonical page.
      {
        source: '/digital-card',
        destination: '/card',
        permanent: true,
      },
      {
        source: '/projects/mohsinai-agent',
        destination: '/projects/mohsin-ai-freelancer-assistant',
        permanent: true,
      },
      // اگر آپ کا کوئی پرانا سیکشن لنک یا پیج ہو، اسے یہاں ایڈ کر سکتے ہیں:
      // {
      //   source: '/old-about-page',
      //   destination: '/',
      //   permanent: true,
      // },
    ];
  },
};

export default nextConfig;
