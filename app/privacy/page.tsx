import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Privacy Policy",
  description: "How this portfolio handles contact messages, essential security data, and anonymous website analytics.",
  path: "/privacy",
});

const sections = [
  {
    title: "Information you submit",
    body: "If you use the contact form, the name, email address, and message you provide are stored in the portfolio's Firebase-backed message system so the site owner can respond. The message may also be sent by email to the portfolio owner. Do not include sensitive personal information in a message.",
  },
  {
    title: "Website analytics",
    body: "This site uses Vercel Web Analytics to understand aggregate visits and page usage. Analytics information is used to improve the site and is not used here to create advertising profiles.",
  },
  {
    title: "Security and administration",
    body: "Administrative pages use an authentication cookie to protect the portfolio management tools. Standard request and security controls may also process technical information needed to protect the site and prevent abuse.",
  },
  {
    title: "Retention and your choices",
    body: "Contact messages are retained in the site's administration system so the owner can manage and respond to inquiries. To ask about a message you submitted or request its removal, contact the portfolio owner using the email address shown on the contact page.",
  },
  {
    title: "Third-party services",
    body: "The site relies on Firebase for protected portfolio data and message storage, Resend for contact email notifications, Cloudinary for project media, and Vercel for hosting and website analytics. Those services may process information as needed to provide their functionality under their own policies.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl space-y-10 px-5 pb-20 pt-32 text-slate-100 sm:px-8">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Privacy Policy", url: "https://mohsinshahzad.vercel.app/privacy" },
      ]} />
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">Legal</p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Privacy policy</h1>
        <p className="text-sm leading-relaxed text-slate-400">This page explains how information is handled when you use this portfolio website.</p>
      </header>
      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title} className="space-y-2 border-t border-slate-800 pt-6">
            <h2 className="text-lg font-semibold text-white">{section.title}</h2>
            <p className="text-sm leading-relaxed text-slate-300">{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
