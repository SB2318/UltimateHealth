"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Award, ExternalLink, Building, BookOpen, X, CheckCircle2, Shield } from "lucide-react";
import { getLocalizedChangemakers } from "@/data/tribute-pillars-i18n";
import { KARIMUL_HAQUE_EDITORIAL } from "@/data/karimul-haque-editorial";

export default function ChangemakersSection() {
  const t = useTranslations("tribute");
  const locale = useLocale();
  const [editorialOpen, setEditorialOpen] = useState(false);

  const changemakers = getLocalizedChangemakers(locale);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditorialOpen(false);
    };
    if (editorialOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [editorialOpen]);

  return (
    <div style={{ width: "100%", boxSizing: "border-box" }}>
      {/* Pillar Introduction Banner */}
      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto 36px",
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 12px",
            borderRadius: "50px",
            fontSize: "0.75rem",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            background: "rgba(59, 130, 246, 0.12)",
            color: "#2563eb",
            border: "1px solid rgba(59, 130, 246, 0.3)",
            marginBottom: "12px",
          }}
        >
          <Award size={14} />
          {t("recognisePillarBadge")}
        </div>

        <h2
          style={{
            fontSize: "clamp(1.6rem, 3.2vw, 2.4rem)",
            fontWeight: 800,
            color: "var(--site-heading, #0f172a)",
            lineHeight: 1.25,
            margin: "0 0 12px",
          }}
        >
          {t("recogniseTitle")}
        </h2>

        <p
          style={{
            fontSize: "0.96rem",
            lineHeight: 1.65,
            color: "var(--explorer-text-secondary, #475569)",
            margin: 0,
          }}
        >
          {t("recogniseSubtitle")}
        </p>
      </div>

      {/* Changemakers Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "28px",
          maxWidth: "1100px",
          margin: "0 auto 48px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {changemakers.map((changemaker) => (
          <div
            key={changemaker.id}
            style={{
              background: "var(--explorer-surface, #ffffff)",
              border: "1px solid var(--explorer-border, #e2e8f0)",
              borderRadius: "22px",
              padding: "28px 24px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.02)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <div>
              {/* Header Badge */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    color: "#2563eb",
                    background: "rgba(59, 130, 246, 0.1)",
                    padding: "3px 8px",
                    borderRadius: "6px",
                    border: "1px solid rgba(59, 130, 246, 0.25)",
                  }}
                >
                  {t("changemakerBadge")}
                </span>
                <span style={{ fontSize: "0.78rem", color: "var(--explorer-text-secondary, #64748b)" }}>
                  {changemaker.countryFlag} {changemaker.country} · {changemaker.eraOrYear}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 800,
                  color: "var(--site-heading, #0f172a)",
                  margin: "0 0 4px",
                }}
              >
                {changemaker.name}
              </h3>

              <div
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "#0d9488",
                  marginBottom: "6px",
                }}
              >
                {changemaker.roleAndField}
              </div>

              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--explorer-text-secondary, #64748b)",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  marginBottom: "16px",
                }}
              >
                <Building size={13} style={{ color: "#64748b" }} />
                <span>{changemaker.organization}</span>
              </div>

              {/* Focus Area */}
              <div
                style={{
                  background: "var(--explorer-bg, #f8fafc)",
                  border: "1px solid var(--explorer-border, #e2e8f0)",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  fontSize: "0.78rem",
                  marginBottom: "16px",
                }}
              >
                <strong style={{ color: "var(--site-heading, #0f172a)", display: "block", marginBottom: "3px" }}>
                  {t("primaryFocusDomainLabel")}
                </strong>
                <span style={{ color: "var(--explorer-text-secondary, #475569)" }}>
                  {changemaker.focusArea}
                </span>
              </div>

              {/* Documented Actions */}
              <div style={{ marginBottom: "14px" }}>
                <div
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "var(--site-heading, #0f172a)",
                    marginBottom: "4px",
                  }}
                >
                  {t("documentedClinicalActionsLabel")}
                </div>
                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.65,
                    color: "var(--explorer-text-secondary, #475569)",
                    margin: 0,
                  }}
                >
                  {changemaker.documentedActions}
                </p>
              </div>

              {/* Measurable Impact */}
              <div
                style={{
                  background: "rgba(59, 130, 246, 0.05)",
                  borderLeft: "3px solid #2563eb",
                  borderRadius: "0 8px 8px 0",
                  padding: "10px 14px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#2563eb",
                    marginBottom: "4px",
                  }}
                >
                  {t("documentedImpactMilestoneLabel")}
                </div>
                <p
                  style={{
                    fontSize: "0.82rem",
                    lineHeight: 1.55,
                    color: "var(--explorer-text-secondary, #334155)",
                    margin: 0,
                  }}
                >
                  {changemaker.measurableImpact}
                </p>
              </div>

              {/* Relevance to Humanity */}
              <div
                style={{
                  background: "rgba(13, 148, 136, 0.05)",
                  borderLeft: "3px solid #0d9488",
                  borderRadius: "0 8px 8px 0",
                  padding: "10px 14px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#0d9488",
                    marginBottom: "4px",
                  }}
                >
                  {t("relevanceGlobalHumanityLabel")}
                </div>
                <p
                  style={{
                    fontSize: "0.82rem",
                    lineHeight: 1.55,
                    color: "var(--explorer-text-secondary, #334155)",
                    margin: 0,
                  }}
                >
                  {changemaker.relevanceToHumanity}
                </p>
              </div>
            </div>

            {/* References Footer */}
            <div
              style={{
                paddingTop: "14px",
                borderTop: "1px solid var(--explorer-border, #e2e8f0)",
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {changemaker.references.map((ref, idx) => (
                  <a
                    key={idx}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      color: "#2563eb",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "3px",
                    }}
                  >
                    <span>{ref.publisher || "Source"}</span>
                    <ExternalLink size={10} />
                  </a>
                ))}
              </div>

              <span style={{ fontSize: "0.7rem", color: "#64748b" }}>
                {t("sourcesListedNote")}
              </span>

              {changemaker.id === "karimul-haque" && (
                <button
                  type="button"
                  onClick={() => setEditorialOpen(true)}
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors cursor-pointer shadow-xs"
                >
                  <BookOpen size={14} />
                  <span>Read Full Editorial (12 Chapters)</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Changemaker Vetting Policy Note */}
      <div
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          background: "var(--explorer-surface, #ffffff)",
          border: "1px solid var(--explorer-border, #e2e8f0)",
          borderRadius: "18px",
          padding: "24px 28px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <h4 style={{ fontSize: "1rem", fontWeight: 800, color: "var(--site-heading, #0f172a)", margin: "0 0 8px" }}>
          {t("howSelectedTitle")}
        </h4>
        <p style={{ fontSize: "0.84rem", lineHeight: 1.6, color: "var(--explorer-text-secondary, #64748b)", margin: 0 }}>
          {t("howSelectedText")}
        </p>
      </div>

      {/* Full Editorial Reader Modal (Matches Remember ProfileDetailModal Design) */}
      {editorialOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="karimul-editorial-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditorialOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px 16px",
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            backdropFilter: "blur(8px)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "760px",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "var(--explorer-surface, #ffffff)",
              border: "1px solid var(--explorer-border, #e2e8f0)",
              borderRadius: "24px",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
              display: "flex",
              flexDirection: "column",
              boxSizing: "border-box",
              textAlign: "left",
            }}
          >
            {/* Sticky Header Bar */}
            <div
              style={{
                position: "sticky",
                top: 0,
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 24px",
                background: "var(--explorer-surface, #ffffff)",
                borderBottom: "1px solid var(--explorer-border, #e2e8f0)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    color: "#2563eb",
                    background: "rgba(59, 130, 246, 0.1)",
                    padding: "3px 8px",
                    borderRadius: "6px",
                    border: "1px solid rgba(59, 130, 246, 0.25)",
                  }}
                >
                  {KARIMUL_HAQUE_EDITORIAL.recognition}
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#059669",
                    background: "rgba(16, 185, 129, 0.1)",
                    padding: "3px 8px",
                    borderRadius: "6px",
                    border: "1px solid rgba(16, 185, 129, 0.25)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <CheckCircle2 size={11} />
                  Source-Verified Editorial
                </span>
              </div>

              <button
                type="button"
                onClick={() => setEditorialOpen(false)}
                aria-label="Close dialog"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "6px",
                  borderRadius: "50%",
                  color: "#94a3b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "28px 24px 36px", display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Hero Summary */}
              <div style={{ borderBottom: "1px solid var(--explorer-border, #e2e8f0)", paddingBottom: "20px" }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#0d9488", marginBottom: "6px" }}>
                  🇮🇳 {KARIMUL_HAQUE_EDITORIAL.location} · {KARIMUL_HAQUE_EDITORIAL.category}
                </div>
                <h2
                  id="karimul-editorial-title"
                  style={{
                    fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)",
                    fontWeight: 800,
                    color: "var(--site-heading, #0f172a)",
                    lineHeight: 1.25,
                    margin: "0 0 10px",
                  }}
                >
                  {KARIMUL_HAQUE_EDITORIAL.title}
                </h2>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.65, color: "var(--explorer-text-secondary, #475569)", margin: 0 }}>
                  {KARIMUL_HAQUE_EDITORIAL.subtitle}
                </p>
              </div>

              {/* 12 Chapters + Conclusion */}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {KARIMUL_HAQUE_EDITORIAL.sections.map((sec, idx) => (
                  <section
                    key={idx}
                    style={{
                      background: "var(--explorer-bg, #f8fafc)",
                      border: "1px solid var(--explorer-border, #e2e8f0)",
                      borderRadius: "16px",
                      padding: "18px 20px",
                    }}
                  >
                    <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "var(--site-heading, #0f172a)", margin: "0 0 10px" }}>
                      {sec.heading}
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} style={{ fontSize: "0.875rem", lineHeight: 1.7, color: "var(--explorer-text-secondary, #334155)", margin: 0 }}>
                          {p}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* Editorial Verification Note */}
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: "14px",
                  borderLeft: "4px solid #0d9488",
                  background: "rgba(13, 148, 136, 0.06)",
                  fontSize: "0.82rem",
                  lineHeight: 1.6,
                  color: "var(--explorer-text-secondary, #475569)",
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                }}
              >
                <Shield size={16} style={{ color: "#0d9488", flexShrink: 0, marginTop: "2px" }} />
                <span>{KARIMUL_HAQUE_EDITORIAL.editorialNote}</span>
              </div>

              {/* Verified Primary References */}
              <div style={{ borderTop: "1px solid var(--explorer-border, #e2e8f0)", paddingTop: "20px" }}>
                <h4 style={{ fontSize: "0.78rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "#64748b", margin: "0 0 12px" }}>
                  Verified Primary Sources &amp; Attribution
                </h4>
                <ol style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.82rem" }}>
                  {KARIMUL_HAQUE_EDITORIAL.references.map((ref, rIdx) => (
                    <li key={rIdx} style={{ color: "var(--explorer-text-secondary, #475569)" }}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px" }}
                      >
                        <span>{ref.title}</span>
                        <ExternalLink size={11} />
                      </a>{" "}
                      <span style={{ color: "#64748b" }}>— {ref.publisher}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
