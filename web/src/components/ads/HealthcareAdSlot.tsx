"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { ExternalLink, ArrowRight, ShieldCheck, Sparkles, X } from "lucide-react";
import type { HealthResource } from "@/types/health-resource";
import type { HealthcareAdCampaign, HealthcareAdSlotProps } from "@/types/ad";
import { getActiveCampaignForPlacement, isPlacementEnabled } from "@/lib/ad-campaigns";
import { withBasePath } from "@/lib/basePath";
import {
  pickRandomHealthResource,
  CURATED_FALLBACK_RESOURCES,
} from "@/lib/ad-helpers.mjs";
import {
  parseHealthResourcesPayload,
  buildExternalLinkProps,
} from "@/lib/health-resources-helpers.mjs";

/**
 * HealthcareAdSlot — Minimal, professional display ad & public health fallback.
 *
 * User Control Features:
 * - Gives user the choice to remove/dismiss the ad anytime via [✕].
 * - Supports independent enable/disable per placement via config, env, or prop.
 * - Automatically rotates and re-displays a fresh resource after a random interval (45–90s),
 *   or when the user scrolls away and re-enters the section.
 * - Minimal, unobtrusive layout with zero layout shift.
 */
export default function HealthcareAdSlot({
  placement,
  variant,
  locale = "en",
  className = "",
  enabled,
}: HealthcareAdSlotProps) {
  const slotEnabled = isPlacementEnabled(placement, enabled);
  const isSidebar = variant === "sidebar" || placement.includes("sidebar");
  const isCompactOrInFeed = variant === "compact" || variant === "in-feed";
  const resolvedVariant = variant || (isSidebar ? "sidebar" : "banner");
  const containerRef = useRef<HTMLDivElement>(null);
  const resourcePoolRef = useRef<HealthResource[]>(CURATED_FALLBACK_RESOURCES);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Check for active direct healthcare partner campaign
  const activeAd: HealthcareAdCampaign | null = slotEnabled
    ? getActiveCampaignForPlacement(placement)
    : null;

  // 2. Synchronous curated fallback resource (prevents any layout shift)
  const [selectedResource, setSelectedResource] = useState<HealthResource>(() =>
    pickRandomHealthResource(CURATED_FALLBACK_RESOURCES, placement)
  );

  // 3. User dismissal state (empowers user to close ads)
  const [isDismissed, setIsDismissed] = useState(false);

  // 4. Dynamic pool fetch (rotates across live database resources)
  useEffect(() => {
    if (!slotEnabled || activeAd) return;

    let isMounted = true;

    async function fetchDynamicPool() {
      try {
        const res = await fetch(withBasePath("/api/health-resources"));
        if (!res.ok) return;

        const data: unknown = await res.json();
        const parsed = parseHealthResourcesPayload(data);

        if (isMounted && parsed.length > 0) {
          resourcePoolRef.current = parsed;
          const randomPick = pickRandomHealthResource(parsed, placement + Date.now());
          setSelectedResource(randomPick);
        }
      } catch {
        // Keeps curated baseline
      }
    }

    fetchDynamicPool();

    return () => {
      isMounted = false;
    };
  }, [placement, activeAd, slotEnabled]);

  // 5. Dismissal logic: random interval re-appearance (45s - 90s)
  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDismissed(true);

    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);

    // Random interval between 45,000ms and 90,000ms (45-90 seconds)
    const randomInterval = Math.floor(Math.random() * (90000 - 45000) + 45000);
    dismissTimerRef.current = setTimeout(() => {
      // Pick a fresh random health resource when re-appearing
      setSelectedResource(pickRandomHealthResource(resourcePoolRef.current));
      setIsDismissed(false);
    }, randomInterval);
  };

  // 6. Section Re-Entry detection: when user scrolls away and comes back, re-display
  useEffect(() => {
    if (!slotEnabled || !isDismissed || !containerRef.current) return;

    let hasScrolledAway = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          hasScrolledAway = true;
        } else if (hasScrolledAway) {
          // User re-entered the section after scrolling away!
          if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
          setSelectedResource(pickRandomHealthResource(resourcePoolRef.current));
          setIsDismissed(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isDismissed, slotEnabled]);

  // Independent slot opt-out (enabled={false}, config override, or env flag)
  if (!slotEnabled) {
    return null;
  }

  // When dismissed, render invisible anchor to detect section re-entry
  if (isDismissed) {
    return (
      <div
        ref={containerRef}
        className="h-0 w-full overflow-hidden transition-all duration-300"
        aria-hidden="true"
      />
    );
  }

  // ─────────────────────────────────────────────────────────────
  // A. SIDEBAR COMPACT FORMAT (Fits in desktop article sidebar)
  // ─────────────────────────────────────────────────────────────
  if (isSidebar) {
    if (activeAd) {
      const adExtProps = buildExternalLinkProps(activeAd.destinationUrl);
      return (
        <aside
          ref={containerRef}
          data-ad-placement={placement}
          data-ad-variant={resolvedVariant}
          aria-label={`Sponsored: ${activeAd.partnerName}`}
          className={`w-full min-h-[112px] rounded-xl border border-slate-200/80 dark:border-[#252538] bg-white dark:bg-[#11111d] p-3.5 shadow-2xs transition-all ${className}`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono tracking-wider uppercase text-slate-400 mb-2">
            <span className="font-bold text-amber-600 dark:text-amber-400">Sponsored</span>
            <div className="flex items-center gap-1.5">
              <span className="truncate max-w-[120px]">{activeAd.partnerName}</span>
              <button
                type="button"
                onClick={handleDismiss}
                className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded"
                title="Remove advertisement"
                aria-label="Remove advertisement"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 mb-1.5">
            <a {...adExtProps} className="hover:underline">
              {activeAd.title}
            </a>
          </h4>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {activeAd.shortDescription}
          </p>

          <a
            {...adExtProps}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-colors"
          >
            <span>Learn More</span>
            <ExternalLink size={11} />
          </a>
        </aside>
      );
    }

    // Sidebar Fallback (Public Resource)
    const extProps = selectedResource.officialUrl
      ? buildExternalLinkProps(selectedResource.officialUrl)
      : null;
    const detailHref = `/${locale}/health-resources/${selectedResource.slug}`;

    return (
      <aside
        ref={containerRef}
        data-ad-placement={placement}
        data-ad-variant={resolvedVariant}
        aria-label="Public health resource"
        className={`w-full min-h-[112px] rounded-xl border border-slate-200/80 dark:border-[#252538] bg-slate-50/70 dark:bg-[#11111d] p-3.5 shadow-2xs transition-all ${className}`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono tracking-wider uppercase text-slate-400 mb-1.5">
          <span className="font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1">
            <ShieldCheck size={11} /> Public Health
          </span>
          <div className="flex items-center gap-2">
            {selectedResource.freeAccess && (
              <span className="text-emerald-600 dark:text-emerald-400 font-sans font-bold text-[9px]">
                Free
              </span>
            )}
            <button
              type="button"
              onClick={handleDismiss}
              className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded"
              title="Remove notice"
              aria-label="Remove notice"
            >
              <X size={12} />
            </button>
          </div>
        </div>

        <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 mb-1">
          <Link href={detailHref} className="hover:text-teal-600 dark:hover:text-teal-400">
            {selectedResource.title}
          </Link>
        </h4>

        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mb-2">
          {selectedResource.provider}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/60 dark:border-[#222234] text-[11px]">
          {extProps && (
            <a
              {...extProps}
              className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 hover:underline"
            >
              <span>Official Site</span>
              <ExternalLink size={10} />
            </a>
          )}
          <Link
            href={detailHref}
            className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
          >
            Details →
          </Link>
        </div>
      </aside>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // B. SLIM HORIZONTAL LEADERBOARD / BANNER (Single-Row Bar)
  // ─────────────────────────────────────────────────────────────

  // Active Sponsored Ad Banner (Dedicated Content + Action Columns, Top-Right Close)
  if (activeAd) {
    const adExtProps = buildExternalLinkProps(activeAd.destinationUrl);
    return (
      <section
        ref={containerRef}
        data-ad-placement={placement}
        data-ad-variant={resolvedVariant}
        aria-label={`Sponsored: ${activeAd.partnerName}`}
        className={`w-full flex justify-center ${
          isCompactOrInFeed ? "px-0 py-1" : "px-4 sm:px-6 py-4"
        } ${className}`}
      >
        <div
          className={`relative mx-auto w-full text-left border border-amber-500/30 border-l-4 border-l-amber-500 bg-gradient-to-r from-amber-50/70 via-white to-amber-50/30 dark:from-[#1b1710] dark:via-[#11111d] dark:to-[#16141c] shadow-sm flex flex-col md:grid md:grid-cols-[1fr_auto] md:items-end ${
            isCompactOrInFeed
              ? "max-w-full rounded-xl p-4 sm:p-5 gap-3 md:gap-4 min-h-[84px]"
              : "max-w-[1100px] rounded-2xl p-5 sm:p-6 gap-4 md:gap-6 min-h-[112px]"
          }`}
        >
          {/* Independent Top-Right Close Button */}
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            title="Remove advertisement"
            aria-label="Remove advertisement"
          >
            <X size={15} />
          </button>

          {/* Content Column */}
          <div className="min-w-0 pr-8 md:pr-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="shrink-0 text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                {activeAd.badgeLabel || "Sponsored"}
              </span>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                {activeAd.partnerName}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              <a {...adExtProps} className="hover:text-teal-700 dark:hover:text-teal-300 hover:underline">
                {activeAd.title}
              </a>
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {activeAd.shortDescription}
            </p>
          </div>

          {/* Action Column */}
          <div className="shrink-0 flex flex-row flex-wrap md:flex-col items-center md:items-end gap-2.5 md:pt-5">
            <a
              {...adExtProps}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors shadow-xs whitespace-nowrap"
            >
              <span>Learn More</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>
    );
  }

  // Public Health Resource Banner (Dedicated Content + Action Columns, Top-Right Close)
  const extProps = selectedResource.officialUrl
    ? buildExternalLinkProps(selectedResource.officialUrl)
    : null;
  const detailHref = `/${locale}/health-resources/${selectedResource.slug}`;

  return (
    <section
      ref={containerRef}
      data-ad-placement={placement}
      data-ad-variant={resolvedVariant}
      aria-label="Public health resource"
      className={`w-full flex justify-center ${
        isCompactOrInFeed ? "px-0 py-1" : "px-4 sm:px-6 py-4"
      } ${className}`}
    >
      <div
        className={`relative mx-auto w-full text-left border border-teal-600/25 border-l-4 border-l-teal-600 dark:border-teal-400/25 dark:border-l-teal-400 bg-gradient-to-r from-teal-50/80 via-white to-cyan-50/40 dark:from-[#0f1f24] dark:via-[#11111d] dark:to-[#121926] shadow-sm hover:shadow-md hover:border-teal-600/40 transition-all flex flex-col md:grid md:grid-cols-[auto_1fr_auto] md:items-center ${
          isCompactOrInFeed
            ? "max-w-full rounded-xl p-4 sm:p-5 gap-3 md:gap-4 min-h-[84px]"
            : "max-w-[1100px] rounded-2xl p-5 sm:p-6 gap-4 md:gap-6 min-h-[112px]"
        }`}
      >
        {/* Independent Top-Right Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors z-10"
          title="Remove notice"
          aria-label="Remove notice"
        >
          <X size={15} />
        </button>

        {/* 1. Left Section: Vertically Centered Shield Icon */}
        <div className="hidden md:flex w-11 h-11 rounded-xl bg-teal-600/10 dark:bg-teal-400/10 text-teal-700 dark:text-teal-300 items-center justify-center shrink-0 border border-teal-600/20 self-center">
          <ShieldCheck size={22} />
        </div>

        {/* 2. Main Content Section */}
        <div className="min-w-0 pr-8 md:pr-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="shrink-0 text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-teal-600/15 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300 border border-teal-600/20">
              Public Resource
            </span>
            {selectedResource.provider && (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {selectedResource.provider}
              </span>
            )}
            {selectedResource.freeAccess && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <Sparkles size={10} /> Free Access
              </span>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
            <Link
              href={detailHref}
              className="hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
            >
              {selectedResource.title}
            </Link>
          </h3>

          {selectedResource.description && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {selectedResource.description}
            </p>
          )}
        </div>

        {/* 3. Right Section: Official Portal Pill + Details Link Beneath */}
        <div className="shrink-0 flex flex-row flex-wrap md:flex-col items-center justify-start md:justify-center gap-2.5 md:gap-1.5 md:pt-5 md:pl-2">
          {extProps && (
            <a
              {...extProps}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full text-xs sm:text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors shadow-xs whitespace-nowrap"
            >
              <span>Official Portal</span>
              <ExternalLink size={13} />
            </a>
          )}

          <Link
            href={detailHref}
            className="inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors whitespace-nowrap"
          >
            <span>Details</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  );
}
