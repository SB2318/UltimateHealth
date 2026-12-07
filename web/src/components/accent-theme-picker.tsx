"use client";

import React, { useEffect, useState, useRef } from "react";
import { Palette, Check } from "lucide-react";

export type AccentColorKey = "teal" | "blue" | "purple" | "emerald" | "orange";

interface AccentOption {
  key: AccentColorKey;
  label: string;
  hex: string;
  hoverHex: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  { key: "teal", label: "Teal (Default)", hex: "#0d9488", hoverHex: "#0f766e" },
  { key: "blue", label: "Blue", hex: "#2563eb", hoverHex: "#1d4ed8" },
  { key: "purple", label: "Purple", hex: "#7c3aed", hoverHex: "#6d28d9" },
  { key: "emerald", label: "Emerald", hex: "#059669", hoverHex: "#047857" },
  { key: "orange", label: "Orange", hex: "#ea580c", hoverHex: "#c2410c" },
];

const STORAGE_KEY = "uh-accent-theme";

function applyAccent(key: AccentColorKey) {
  const option = ACCENT_OPTIONS.find((o) => o.key === key) || ACCENT_OPTIONS[0];
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-accent", option.key);
    document.documentElement.style.setProperty("--uh-accent", option.hex);
    document.documentElement.style.setProperty("--uh-accent-hover", option.hoverHex);
  }
}

export function AccentThemePicker() {
  const [accent, setAccent] = useState<AccentColorKey>("teal");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as AccentColorKey | null;
      if (saved && ACCENT_OPTIONS.some((o) => o.key === saved)) {
        setAccent(saved);
        applyAccent(saved);
      } else {
        applyAccent("teal");
      }
    } catch {
      applyAccent("teal");
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const handleSelect = (key: AccentColorKey) => {
    setAccent(key);
    applyAccent(key);
    try {
      localStorage.setItem(STORAGE_KEY, key);
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  };

  const current = ACCENT_OPTIONS.find((o) => o.key === accent) || ACCENT_OPTIONS[0];

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Choose accent color theme"
        aria-expanded={open}
        title={`Accent color: ${current.label}`}
        className="h-9 w-9 rounded-lg border border-slate-200 dark:border-[#28283e] bg-white/80 dark:bg-[#141422] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1f1f33] transition-colors cursor-pointer"
      >
        <Palette className="w-4 h-4" style={{ color: current.hex }} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Accent color options"
          className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 dark:border-[#28283e] bg-white dark:bg-[#13131f] shadow-lg p-1.5 z-50"
        >
          <div className="px-2.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            Accent Color
          </div>
          {ACCENT_OPTIONS.map((opt) => {
            const active = opt.key === accent;
            return (
              <button
                key={opt.key}
                type="button"
                role="menuitem"
                onClick={() => handleSelect(opt.key)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-slate-100 dark:bg-[#1e1e30] text-slate-900 dark:text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1a1a2a]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: opt.hex }}
                  />
                  <span>{opt.label}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
