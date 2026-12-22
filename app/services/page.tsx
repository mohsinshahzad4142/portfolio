"use client";

import ServicesSection from "@/app/components/ServicesSection";
import FAQ from "@/app/components/FAQ";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-20">
      <ServicesSection />
      <FAQ variant="dark" />
    </div>
  );
}
