"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HealthResource } from "@/types/health-resource";
import {
  parsePlacementPayload,
  resolvePlacementState,
} from "@/lib/health-resources-helpers.mjs";
import HealthResourceCard from "./HealthResourceCard";
import HealthcareAdSlot from "@/components/ads/HealthcareAdSlot";

interface ResourcePlacementProps {
  placement: string;
  locale?: string;
  variant?: "banner" | "sidebar" | "compact" | "card";
}

/**
 * Ad-slot fallback placement.
 * When the backend placement API provides dedicated resources, it displays them.
 * When in fallback mode (no dedicated backend placement), it seamlessly renders
 * HealthcareAdSlot which displays approved healthcare partner ads or randomly
 * rotates verified Public Health Resources — never a blank slot, never layout shift.
 */
export default function ResourcePlacement({
  placement,
  locale = "en",
  variant,
}: ResourcePlacementProps) {
  const [resources, setResources] = useState<HealthResource[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(
          `/api/health-resources?placement=${encodeURIComponent(placement)}`
        );
        if (!res.ok) {
          if (!cancelled) setError(true);
          return;
        }
        const data: unknown = await res.json();
        const parsed = parsePlacementPayload(data, placement);
        if (!cancelled) {
          setResources(parsed ? (parsed.resources as HealthResource[]) : []);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [placement]);

  const state = resolvePlacementState({
    loading: resources === null && !error,
    error,
    resources: resources ?? [],
  });

  if (state === "loading") {
    return (
      <section
        aria-label="Public health resources"
        aria-busy="true"
        className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="min-h-[200px] animate-pulse rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900" />
      </section>
    );
  }

  // If backend returns a dedicated placement list of resources, render the list
  if (state === "list" && resources && resources.length > 0) {
    return (
      <section
        aria-label="Public health resources"
        className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Public Health Resources
          </h2>
          <Link
            href={`/${locale}/health-resources`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            Browse all resources
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <HealthResourceCard
              key={resource.id}
              resource={resource}
              locale={locale}
            />
          ))}
        </div>
      </section>
    );
  }

  // Fallback state: delegate directly to HealthcareAdSlot which shows approved ad
  // or dynamically rotates verified Public Health Resources!
  return (
    <HealthcareAdSlot
      placement={placement}
      variant={variant}
      locale={locale}
    />
  );
}
