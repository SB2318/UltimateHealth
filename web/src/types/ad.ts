/**
 * Healthcare Advertising & Placement Slot Types
 *
 * Guiding Principle: User trust over advertising revenue.
 * Healthcare relevance over commercial reach. Medical integrity over monetization.
 */

import type { HealthResource } from "./health-resource";

export type ApprovedAdCategory =
  | "hospitals_and_healthcare_institutions"
  | "clinics_and_diagnostic_laboratories"
  | "medical_research_and_educational_institutions"
  | "healthcare_technology_platforms"
  | "medical_journals_and_publications"
  | "medical_equipment_providers"
  | "health_education_and_wellness";

export type ProhibitedAdCategory =
  | "gambling_and_betting"
  | "alcohol_and_tobacco"
  | "recreational_drugs"
  | "unrelated_commercial_products"
  | "misleading_medical_products_and_miracle_cures"
  | "unverified_supplements_and_medicines"
  | "unsupported_disease_treatment_claims"
  | "financial_promotions_and_get_rich_quick";

export interface HealthcareAdCampaign {
  id: string;
  partnerName: string;
  title: string;
  shortDescription: string;
  category: ApprovedAdCategory;
  destinationUrl: string;
  thumbnailUrl?: string;
  badgeLabel?: "Sponsored" | "Healthcare Partner" | "Advertisement";
  placement: "homepage-banner" | "article-sidebar" | "article-footer" | "health-awareness" | string;
  status: "active" | "paused" | "expired";
  startDate?: string;
  endDate?: string;
}

export type AdSlotVariant = "banner" | "sidebar" | "compact" | "card" | "in-feed";

export interface HealthcareAdSlotProps {
  placement: string;
  variant?: AdSlotVariant;
  locale?: string;
  className?: string;
  enabled?: boolean;
}

export type AdSlotDisplayMode =
  | { type: "ad"; ad: HealthcareAdCampaign }
  | { type: "resource"; resource: HealthResource }
  | { type: "fallback"; directoryUrl: string };
