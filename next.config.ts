import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trailing-slash normalization is declared below so /digital-card/ can land on /card in one hop.
  skipTrailingSlashRedirect: true,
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
      // Trailing-slash variant of the digital card lands on /card in a single 308.
      {
        source: '/digital-card/',
        destination: '/card',
        permanent: true,
      },
      // Same trailing-slash normalization Next.js applies by default for every other path.
      {
        source: '/:path(.*)/',
        destination: '/:path',
        permanent: true,
      },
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
      // Permanent (308) redirects for duplicate service and tool URLs.
      {
        source: '/services/wordpress-woocommerce',
        destination: '/services/wordpress',
        permanent: true,
      },
      {
        source: '/services/nextjs-development',
        destination: '/services/nextjs-full-stack-developer',
        permanent: true,
      },
      {
        source: '/services/ai-web-apps',
        destination: '/services/ai-web-app',
        permanent: true,
      },
      {
        source: '/services/saas-development',
        destination: '/services/saas-dashboard',
        permanent: true,
      },
      {
        source: '/calculator',
        destination: '/tools/calculator',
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
