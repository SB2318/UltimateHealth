'use client';

import React from 'react';
import { Play } from 'lucide-react';

interface AboutExploreActionsProps {
  label: string;
}

/**
 * Small client island for triggering the interactive platform tour modal from
 * the Server Component About page.
 */
export default function AboutExploreActions({ label }: AboutExploreActionsProps) {
  const openTour = () => {
    window.dispatchEvent(new CustomEvent('open-explore-platform-modal'));
    window.dispatchEvent(new CustomEvent('open-explore-platform'));
    window.dispatchEvent(new CustomEvent('open-uh-tour'));
  };

  return (
    <button
      type="button"
      onClick={openTour}
      id="about-hero-explore-cta"
      className="inline-flex items-center gap-2 px-6! py-3.5! rounded-xl font-bold text-sm text-indigo-700 dark:text-indigo-200 bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
    >
      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
