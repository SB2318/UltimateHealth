/**
 * ad-helpers.mjs — pure, dependency-free helpers for healthcare ad slots
 * and public-health resource fallback selection.
 * Testable with node --test without bundlers.
 */

export const APPROVED_AD_CATEGORIES = new Set([
  "hospitals_and_healthcare_institutions",
  "clinics_and_diagnostic_laboratories",
  "medical_research_and_educational_institutions",
  "healthcare_technology_platforms",
  "medical_journals_and_publications",
  "medical_equipment_providers",
  "health_education_and_wellness",
]);

export const PROHIBITED_AD_CATEGORIES = new Set([
  "gambling_and_betting",
  "alcohol_and_tobacco",
  "recreational_drugs",
  "unrelated_commercial_products",
  "misleading_medical_products_and_miracle_cures",
  "unverified_supplements_and_medicines",
  "unsupported_disease_treatment_claims",
  "financial_promotions_and_get_rich_quick",
]);

/**
 * Validates that an advertiser destination URL is safe, secure, and not a private/local IP.
 */
export function isValidDestinationUrl(urlStr) {
  if (typeof urlStr !== "string" || !urlStr.trim()) return false;
  const trimmed = urlStr.trim();

  // Must use strict HTTPS protocol
  if (!trimmed.startsWith("https://")) return false;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return false;

    // Disallow embedded credentials (e.g. https://user:pass@domain.com)
    if (parsed.username || parsed.password) return false;

    const hostname = parsed.hostname.toLowerCase();

    // Reject localhost, local addresses, and raw private IPv4/IPv6
    if (
      hostname === "localhost" ||
      hostname.endsWith(".localhost") ||
      hostname.endsWith(".local") ||
      hostname.endsWith(".internal") ||
      hostname.startsWith("127.") ||
      hostname.startsWith("10.") ||
      hostname.startsWith("192.168.") ||
      hostname === "0.0.0.0" ||
      hostname === "::1"
    ) {
      return false;
    }

    // Must have a valid dot-separated domain
    if (!hostname.includes(".")) return false;

    return true;
  } catch {
    return false;
  }
}

/**
 * Validates a healthcare ad campaign against our medical integrity policy.
 */
export function isValidHealthcareAd(ad) {
  if (!ad || typeof ad !== "object") return false;
  if (!ad.id || typeof ad.id !== "string") return false;
  if (!ad.partnerName || typeof ad.partnerName !== "string") return false;
  if (!ad.title || typeof ad.title !== "string") return false;
  if (ad.status !== "active") return false;

  // Category must be in the approved healthcare list
  if (!APPROVED_AD_CATEGORIES.has(ad.category)) return false;

  // URL must pass security checks
  if (!isValidDestinationUrl(ad.destinationUrl)) return false;

  // Check date bounds if provided
  const now = Date.now();
  if (ad.startDate && new Date(ad.startDate).getTime() > now) return false;
  if (ad.endDate && new Date(ad.endDate).getTime() < now) return false;

  return true;
}

/**
 * Curated baseline Public Health Resources for instant zero-latency fallback.
 */
export const CURATED_FALLBACK_RESOURCES = [
  {
    id: "tele-manas-14416",
    slug: "tele-manas-mental-health-helpline",
    title: "Tele-MANAS Comprehensive Mental Health Helpline (14416)",
    description:
      "Round-the-clock, toll-free national tele-mental health assistance service offering psychological counseling and psychiatric care across 20+ regional languages.",
    provider: "NIMHANS & Ministry of Health and Family Welfare",
    category: "Mental Health & Counseling",
    sourceType: "government",
    region: "National / India",
    resourceType: "Helpline",
    tags: ["mental-health", "counseling", "helpline", "tele-manas"],
    officialUrl: "https://telemanas.mohfw.gov.in",
    freeAccess: true,
  },
  {
    id: "ayushman-bharat-pmjay",
    slug: "ayushman-bharat-pmjay",
    title: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
    description:
      "World's largest government-funded healthcare assurance scheme offering cashless hospital cover up to ₹5 lakh per eligible family per year.",
    provider: "National Health Authority (NHA)",
    category: "Government Healthcare Schemes",
    sourceType: "government",
    region: "National / India",
    resourceType: "Scheme",
    tags: ["insurance", "hospitalization", "cashless", "ayushman bharat"],
    officialUrl: "https://pmjay.gov.in",
    freeAccess: true,
  },
  {
    id: "eraktkosh-blood-bank",
    slug: "eraktkosh-blood-bank-directory",
    title: "e-RaktKosh: Centralized Blood Bank Management & Stock Portal",
    description:
      "Official national portal for real-time blood availability search, nearest blood bank locator, and voluntary donor registration across licensed blood banks.",
    provider: "Ministry of Health & Family Welfare",
    category: "Blood Donation and Blood Banks",
    sourceType: "government",
    region: "National / India",
    resourceType: "Portal",
    tags: ["blood-bank", "blood-donation", "emergency-care", "eraktkosh"],
    officialUrl: "https://eraktkosh.in",
    freeAccess: true,
  },
  {
    id: "medlineplus-nih",
    slug: "medlineplus-consumer-health-directory",
    title: "MedlinePlus Health Information & Drug Guide (NIH / NLM)",
    description:
      "Trusted, ad-free health encyclopedia from the US National Library of Medicine, providing clear, reliable information on thousands of health conditions, symptoms, and medications.",
    provider: "National Library of Medicine (NLM), NIH",
    category: "Public Health Education",
    sourceType: "government",
    region: "Global",
    resourceType: "Directory",
    tags: ["health-education", "medical-encyclopedia", "nih", "consumer-health"],
    officialUrl: "https://medlineplus.gov",
    freeAccess: true,
  },
  {
    id: "msf-crisis-care",
    slug: "msf-doctors-without-borders-medical-care",
    title: "Doctors Without Borders / Médecins Sans Frontières (MSF) Crisis Care",
    description:
      "International independent medical humanitarian organization providing emergency medical aid, trauma surgeries, and epidemic response in conflict and disaster zones.",
    provider: "Médecins Sans Frontières (MSF)",
    category: "Emergency & Trauma Services",
    sourceType: "verified-ngo",
    region: "Global",
    resourceType: "Program",
    tags: ["msf", "humanitarian-medicine", "emergency-care", "crisis-relief"],
    officialUrl: "https://www.msf.org",
    freeAccess: true,
  },
  {
    id: "esanjeevani-telemedicine",
    slug: "esanjeevani-teleconsultation-service",
    title: "eSanjeevani National Teleconsultation Service",
    description:
      "Government telemedicine platform providing free online doctor and specialist teleconsultations from home through video calls and digital prescriptions.",
    provider: "Ministry of Health and Family Welfare (MoHFW)",
    category: "Telemedicine & Consultations",
    sourceType: "government",
    region: "National / India",
    resourceType: "Portal",
    tags: ["telemedicine", "online-doctor", "teleconsultation", "esanjeevani"],
    officialUrl: "https://esanjeevani.mohfw.gov.in",
    freeAccess: true,
  },
];

/**
 * Randomly picks one health resource from an array, with fallback to curated baseline list.
 * Can pass an optional deterministic index or seed string.
 */
export function pickRandomHealthResource(resources, seedOrIndex) {
  const pool = Array.isArray(resources) && resources.length > 0
    ? resources
    : CURATED_FALLBACK_RESOURCES;

  if (typeof seedOrIndex === "number" && !isNaN(seedOrIndex)) {
    const idx = Math.abs(Math.floor(seedOrIndex)) % pool.length;
    return pool[idx];
  }

  if (typeof seedOrIndex === "string" && seedOrIndex.trim()) {
    let hash = 0;
    for (let i = 0; i < seedOrIndex.length; i++) {
      hash = (hash << 5) - hash + seedOrIndex.charCodeAt(i);
      hash |= 0;
    }
    const idx = Math.abs(hash) % pool.length;
    return pool[idx];
  }

  const randomIdx = Math.floor(Math.random() * pool.length);
  return pool[randomIdx];
}

/**
 * Per-placement configuration registry.
 * Every ad slot can be enabled/disabled independently or overridden via NEXT_PUBLIC_DISABLED_AD_SLOTS.
 */
export const DEFAULT_AD_SLOT_CONFIG = {
  "hero-cta-slot": { enabled: true, variant: "compact" },
  "purpose-pillar-slot": { enabled: true, variant: "banner" },
  "homepage-articles-slot": { enabled: true, variant: "banner" },
  "homepage-programs-slot": { enabled: true, variant: "compact" },
  "article-sidebar": { enabled: true, variant: "sidebar" },
  "article-intro-slot": { enabled: true, variant: "compact" },
  "article-in-content-slot": { enabled: true, variant: "in-feed" },
  "article-footer": { enabled: true, variant: "banner" },
  "articles-listing-banner": { enabled: true, variant: "banner" },
  "articles-listing-in-feed": { enabled: true, variant: "in-feed" },
  "podcasts-listing-banner": { enabled: true, variant: "compact" },
  "podcasts-listing-in-feed": { enabled: true, variant: "in-feed" },
  "podcast-detail-banner": { enabled: true, variant: "compact" },
  "podcast-detail-footer": { enabled: true, variant: "banner" },
  "health-awareness": { enabled: true, variant: "banner" },
  "glossary-directory-banner": { enabled: true, variant: "compact" },
  "glossary-bottom-banner": { enabled: true, variant: "banner" },
  "health-resources-banner": { enabled: true, variant: "compact" },
  "about-community-slot": { enabled: true, variant: "banner" },
  "apps-directory-banner": { enabled: true, variant: "banner" },
  "contribute-banner": { enabled: true, variant: "banner" },
};

/**
 * Resolves whether a named ad placement slot should be rendered.
 * Supports explicit prop override, config map override, and env opt-out.
 */
export function isAdSlotEnabled(placement, overrides, propEnabled) {
  if (typeof propEnabled === "boolean") return propEnabled;
  const normalized = typeof placement === "string" ? placement.trim().toLowerCase() : "";
  if (!normalized) return false;

  if (overrides && typeof overrides === "object" && typeof overrides[normalized] === "boolean") {
    return overrides[normalized];
  }

  const envDisabled =
    typeof process !== "undefined" &&
    process.env &&
    typeof process.env.NEXT_PUBLIC_DISABLED_AD_SLOTS === "string"
      ? process.env.NEXT_PUBLIC_DISABLED_AD_SLOTS.split(",")
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean)
      : [];
  if (envDisabled.includes(normalized)) return false;

  const defaultEntry = DEFAULT_AD_SLOT_CONFIG[normalized];
  return defaultEntry ? defaultEntry.enabled !== false : true;
}
