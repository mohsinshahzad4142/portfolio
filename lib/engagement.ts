export interface EngagementStats {
  views: number;
  likes: number;
}

export const ENGAGEMENT_BASELINES: Record<string, EngagementStats> = {
  "portfolio-site": { views: 1048, likes: 40 },

  "smart-clinic-erp": { views: 856, likes: 142 },
  "ai-resume-studio": { views: 640, likes: 98 },
  "mohsin-ai-freelancer-assistant": { views: 710, likes: 115 },
  "mohsin-aesthetic-wear": { views: 520, likes: 85 },

  "pharmacy-management-system": { views: 410, likes: 65 },
  "portfolio": { views: 640, likes: 98 },
  "mohsinai": { views: 530, likes: 74 },
  "mohsinai-agent": { views: 710, likes: 115 },
  "ai-seo-orchestrator": { views: 490, likes: 82 },
  "ai-company-os": { views: 620, likes: 95 },
  "nexacommerce": { views: 580, likes: 88 },
  "school-fee-management-system": { views: 390, likes: 54 },
  "doctor-management": { views: 450, likes: 70 },
  "aesthetic-gym": { views: 340, likes: 49 },
  "modern-booking-restaurant": { views: 410, likes: 62 },
  "graphic-design-landing-page": { views: 310, likes: 41 },
  "invoice-maker": { views: 480, likes: 76 },
};

export function getEngagementBaseline(target: string): EngagementStats {
  return ENGAGEMENT_BASELINES[target] ?? { views: 0, likes: 0 };
}

export function isValidEngagementTarget(target: unknown): target is string {
  return (
    typeof target === "string" &&
    /^[a-z0-9-]{1,100}$/.test(target)
  );
}
