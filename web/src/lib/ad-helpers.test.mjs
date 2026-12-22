import test from "node:test";
import assert from "node:assert/strict";
import {
  APPROVED_AD_CATEGORIES,
  PROHIBITED_AD_CATEGORIES,
  isValidDestinationUrl,
  isValidHealthcareAd,
  pickRandomHealthResource,
  CURATED_FALLBACK_RESOURCES,
  DEFAULT_AD_SLOT_CONFIG,
  isAdSlotEnabled,
} from "./ad-helpers.mjs";

test("isValidDestinationUrl accepts legitimate HTTPS healthcare domains", () => {
  assert.equal(isValidDestinationUrl("https://aiims.edu"), true);
  assert.equal(isValidDestinationUrl("https://www.who.int/programmes"), true);
  assert.equal(isValidDestinationUrl("https://telemanas.mohfw.gov.in/portal"), true);
});

test("isValidDestinationUrl rejects dangerous, insecure, or private addresses", () => {
  assert.equal(isValidDestinationUrl("http://unencrypted-site.org"), false); // No HTTP
  assert.equal(isValidDestinationUrl("javascript:alert(1)"), false); // No script scheme
  assert.equal(isValidDestinationUrl("https://localhost:3000"), false); // No localhost
  assert.equal(isValidDestinationUrl("https://127.0.0.1"), false); // No loopback IP
  assert.equal(isValidDestinationUrl("https://192.168.1.1/ad"), false); // No private IP
  assert.equal(isValidDestinationUrl("https://admin:pass@hospital.org"), false); // No credentials
  assert.equal(isValidDestinationUrl("not-a-url"), false);
  assert.equal(isValidDestinationUrl(""), false);
  assert.equal(isValidDestinationUrl(null), false);
});

test("isValidHealthcareAd validates compliant healthcare campaigns", () => {
  const validAd = {
    id: "partner-apollo-01",
    partnerName: "Apollo Hospitals Diagnostic Centre",
    title: "Free Preventive Cardiology Screening Camp",
    shortDescription: "Book a complimentary cardiovascular health assessment.",
    category: "hospitals_and_healthcare_institutions",
    destinationUrl: "https://apollohospitals.com/preventive-checkup",
    placement: "homepage-banner",
    status: "active",
  };
  assert.equal(isValidHealthcareAd(validAd), true);
});

test("isValidHealthcareAd rejects prohibited or non-compliant campaigns", () => {
  const gamblingAd = {
    id: "bad-ad-1",
    partnerName: "Betting Inc",
    title: "Win Big",
    category: "gambling_and_betting",
    destinationUrl: "https://casino.com",
    status: "active",
  };
  assert.equal(isValidHealthcareAd(gamblingAd), false);

  const inactiveAd = {
    id: "ad-2",
    partnerName: "City Clinic",
    title: "Flu Shot",
    category: "clinics_and_diagnostic_laboratories",
    destinationUrl: "https://cityclinic.org",
    status: "paused",
  };
  assert.equal(isValidHealthcareAd(inactiveAd), false);
});

test("APPROVED_AD_CATEGORIES and PROHIBITED_AD_CATEGORIES are mutually exclusive and comprehensive", () => {
  assert.ok(APPROVED_AD_CATEGORIES.has("hospitals_and_healthcare_institutions"));
  assert.ok(APPROVED_AD_CATEGORIES.has("clinics_and_diagnostic_laboratories"));
  assert.ok(PROHIBITED_AD_CATEGORIES.has("gambling_and_betting"));
  assert.ok(PROHIBITED_AD_CATEGORIES.has("alcohol_and_tobacco"));
  assert.ok(PROHIBITED_AD_CATEGORIES.has("misleading_medical_products_and_miracle_cures"));

  for (const cat of APPROVED_AD_CATEGORIES) {
    assert.equal(PROHIBITED_AD_CATEGORIES.has(cat), false);
  }
});

test("CURATED_FALLBACK_RESOURCES contains verified emergency and citizen services", () => {
  assert.ok(CURATED_FALLBACK_RESOURCES.length >= 5);
  for (const item of CURATED_FALLBACK_RESOURCES) {
    assert.ok(item.title);
    assert.ok(item.slug);
    assert.ok(item.officialUrl.startsWith("https://"));
    assert.equal(item.freeAccess, true);
  }
});

test("pickRandomHealthResource picks valid resources deterministically with seed and safely from pool", () => {
  const r1 = pickRandomHealthResource(CURATED_FALLBACK_RESOURCES, "homepage-banner");
  const r2 = pickRandomHealthResource(CURATED_FALLBACK_RESOURCES, "homepage-banner");
  assert.equal(r1.id, r2.id); // Same seed yields consistent selection

  const rArticle = pickRandomHealthResource(CURATED_FALLBACK_RESOURCES, 2);
  assert.equal(rArticle.id, CURATED_FALLBACK_RESOURCES[2].id);

  const emptyFallback = pickRandomHealthResource([]);
  assert.ok(emptyFallback);
  assert.ok(emptyFallback.title);
});

test("isAdSlotEnabled supports independent enable/disable per placement", () => {
  assert.equal(isAdSlotEnabled("homepage-articles-slot"), true);
  assert.equal(isAdSlotEnabled("articles-listing-banner"), true);
  assert.equal(isAdSlotEnabled("podcast-detail-banner"), true);

  // Prop-level toggle overrides config and env
  assert.equal(isAdSlotEnabled("homepage-articles-slot", undefined, false), false);
  assert.equal(isAdSlotEnabled("custom-slot", { "custom-slot": false }, true), true);

  // Overrides map toggles single placement without affecting siblings
  const overrides = { "articles-listing-banner": false };
  assert.equal(isAdSlotEnabled("articles-listing-banner", overrides), false);
  assert.equal(isAdSlotEnabled("articles-listing-in-feed", overrides), true);

  // Empty/invalid placement names stay disabled
  assert.equal(isAdSlotEnabled(""), false);
  assert.equal(isAdSlotEnabled(null), false);

  // Canonical placements exist in DEFAULT_AD_SLOT_CONFIG
  assert.ok(DEFAULT_AD_SLOT_CONFIG["articles-listing-banner"]);
  assert.ok(DEFAULT_AD_SLOT_CONFIG["podcasts-listing-banner"]);
  assert.ok(DEFAULT_AD_SLOT_CONFIG["glossary-directory-banner"]);
  assert.ok(DEFAULT_AD_SLOT_CONFIG["about-community-slot"]);
});
