import ServicesSection from "@/app/components/ServicesSection";
import FAQ from "@/app/components/FAQ";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-20">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Hire Next.js Developer", url: "https://mohsinshahzad.vercel.app/services" },
      ]} />
      <ServicesSection />
      <FAQ variant="dark" />
    </div>
  );
}
