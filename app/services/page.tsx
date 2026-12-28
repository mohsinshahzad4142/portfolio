import ServicesSection from "@/app/components/ServicesSection";
import FAQ from "@/app/components/FAQ";
import JsonLd from "@/app/components/JsonLd";
import { cms } from "@/lib/cms";
import { absoluteUrl, createBreadcrumbJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";

export const revalidate = 300;

export default async function ServicesPage() {
  let faqs: Array<{ question: string; answer: string }> = [];

  try {
    const entries = await cms.getEntries("faqs");
    faqs = entries
      .filter((entry) => entry.data.page === "services")
      .sort((first, second) => first.data.order - second.data.order)
      .map((entry) => ({ question: entry.data.question, answer: entry.data.answer }));
  } catch {
    faqs = [];
  }

  const breadcrumb = createBreadcrumbJsonLd([
    { name: "Home", url: absoluteUrl("/") },
    { name: "Next.js & Full Stack Development Services", url: absoluteUrl("/services") },
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-20">
      <JsonLd data={faqs.length > 0 ? [breadcrumb, getFaqSchema(faqs)] : breadcrumb} />
      <ServicesSection />
      <FAQ variant="dark" />
    </main>
  );
}
