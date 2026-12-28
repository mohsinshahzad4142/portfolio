export const ENGAGEMENT_TARGET_IDS = [
  "portfolio-site",
  "smart-clinic-erp",
  "ai-resume-studio",
  "mohsin-ai-freelancer-assistant",
  "mohsin-aesthetic-wear",
  "pharmacy-management-system",
  "portfolio",
  "mohsinai",
  "mohsinai-agent",
  "ai-seo-orchestrator",
  "ai-company-os",
  "nexacommerce",
  "school-fee-management-system",
  "doctor-management",
  "aesthetic-gym",
  "modern-booking-restaurant",
  "graphic-design-landing-page",
  "invoice-maker",
] as const;

export function isValidEngagementTarget(target: unknown): target is string {
  return typeof target === "string" && /^[a-z0-9-]{1,100}$/.test(target);
}
