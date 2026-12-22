/**
 * Healthcare Advertising Partner Campaigns Registry
 *
 * In accordance with UltimateHealth's medical integrity guidelines:
 * - Only verified healthcare institutions (Hospitals, Clinics, Diagnostic Labs,
 *   Medical Research, Accredited Healthtech) are eligible.
 * - Zero behavioral tracking, zero condition-based profiling.
 * - When no active approved campaign exists for a slot, the slot automatically
 *   falls back to displaying curated and dynamic Public Health Resources.
 */

import type { HealthcareAdCampaign } from "@/types/ad";
import {
  DEFAULT_AD_SLOT_CONFIG,
  isAdSlotEnabled,
  isValidHealthcareAd,
} from "./ad-helpers.mjs";

export { DEFAULT_AD_SLOT_CONFIG, isAdSlotEnabled };

/**
 * Independent per-placement enable/disable overrides.
 * Set a placement key to `false` to disable that specific ad slot globally.
 */
export const AD_SLOT_OVERRIDES: Record<string, boolean> = {};

/**
 * Checks whether an ad placement slot is currently enabled.
 */
export function isPlacementEnabled(
  placement: string,
  propEnabled?: boolean
): boolean {
  return isAdSlotEnabled(placement, AD_SLOT_OVERRIDES, propEnabled);
}

/**
 * Active direct healthcare partnership campaigns.
 * Kept empty by default — all slots cleanly display Public Health Resources fallback.
 */
export const ACTIVE_AD_CAMPAIGNS: HealthcareAdCampaign[] = [
  // Example approved direct partnership campaigns can be registered here:
  // {
  //   id: "sample-partner-aiims",
  //   partnerName: "National Health Portal",
  //   title: "Free Preventative Health Assessment",
  //   shortDescription: "Access official diagnostic tools and preventive screening resources.",
  //   category: "hospitals_and_healthcare_institutions",
  //   destinationUrl: "https://www.nhp.gov.in",
  //   placement: "homepage-banner",
  //   status: "active",
  // }
];

/**
 * Finds an approved, active healthcare ad campaign for a given placement.
 * Returns null if no active campaign matches (triggering public health resource fallback).
 */
export function getActiveCampaignForPlacement(
  placement: string
): HealthcareAdCampaign | null {
  if (!isPlacementEnabled(placement)) return null;
  const normalized = (placement || "").trim().toLowerCase();

  const campaign = ACTIVE_AD_CAMPAIGNS.find(
    (c) =>
      c.status === "active" &&
      (c.placement.toLowerCase() === normalized || c.placement === "all") &&
      isValidHealthcareAd(c)
  );

  return campaign || null;
}
