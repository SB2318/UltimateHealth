"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { useTranslations } from "next-intl";
import { Search, X, Globe, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { resolveArticleImageUrl } from "@/lib/article-image";
import { getApiUrl } from "@/lib/api";
import type { ApiArticle, ApiArticlesResponse } from "@/types/api-article";
import HealthcareAdSlot from "@/components/ads/HealthcareAdSlot";

interface ArticlesExplorerProps {
  initialArticles: ApiArticle[];
  initialTotalPages?: number;
  initialTotal?: number;
  locale: string;
}

const LANGUAGE_DISPLAY_NAMES: Record<string, string> = {
  "en": "English",
  "en-IN": "English",
  "hi": "हिन्दी (Hindi)",
  "hi-IN": "हिन्दी (Hindi)",
  "bn": "বাংলা (Bengali)",
  "bn-IN": "বাংলা (Bengali)",
  "ta": "தமிழ் (Tamil)",
  "ta-IN": "தமிழ் (Tamil)",
  "te": "తెలుగు (Telugu)",
  "te-IN": "తెలుగు (Telugu)",
  "mr": "मराठी (Marathi)",
  "mr-IN": "मराठी (Marathi)",
  "gu": "ગુજરાતી (Gujarati)",
  "gu-IN": "ગુજરાતી (Gujarati)",
  "kn": "ಕನ್ನಡ (Kannada)",
  "kn-IN": "ಕನ್ನಡ (Kannada)",
  "ml": "മലയാളം (Malayalam)",
  "ml-IN": "മലയാളം (Malayalam)",
  "es": "Español (Spanish)",
  "fr": "Français (French)",
  "de": "Deutsch (German)",
};

function formatLanguageName(code: string): string {
  if (!code) return "English";
  if (LANGUAGE_DISPLAY_NAMES[code]) {
    return LANGUAGE_DISPLAY_NAMES[code];
  }
  const prefix = code.split("-")[0]?.toLowerCase();
  if (prefix && LANGUAGE_DISPLAY_NAMES[prefix]) {
    return LANGUAGE_DISPLAY_NAMES[prefix];
  }
  return code.toUpperCase();
}

function getVisiblePages(current: number, total: number): (number | string)[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }
  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "...", current - 1, current, current + 1, "...", total];
}

export default function ArticlesExplorer({
  initialArticles,
  initialTotalPages = 1,
  initialTotal,
  locale,
}: ArticlesExplorerProps) {
  const t = useTranslations("articles");

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchFocused, setSearchFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [articles, setArticles] = useState<ApiArticle[]>(initialArticles);
  const [totalPages, setTotalPages] = useState(initialTotalPages || 1);
  const [totalCount, setTotalCount] = useState(initialTotal || (initialTotalPages * 9) || initialArticles.length);

  const cacheRef = useRef<Record<string, { articles: ApiArticle[]; totalPages: number; total: number }>>({});

  // Debounce search input by 350ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Sync with initial articles when props change
  useEffect(() => {
    setArticles(initialArticles);
    setTotalPages(initialTotalPages || 1);
    setTotalCount(initialTotal || (initialTotalPages * 9) || initialArticles.length);
  }, [initialArticles, initialTotalPages, initialTotal]);

  // Fetch data on page change, search change, or language change
  useEffect(() => {
    const isInitialBrowse =
      currentPage === 1 &&
      selectedLanguage === "all" &&
      !debouncedQuery;

    if (isInitialBrowse) {
      setArticles(initialArticles);
      setTotalPages(initialTotalPages || 1);
      setTotalCount(initialTotal || (initialTotalPages * 9) || initialArticles.length);
      setIsLoading(false);
      return;
    }

    const isSearch = Boolean(debouncedQuery);
    const cacheKey = `${isSearch ? `search:${debouncedQuery}` : "browse"}_${selectedLanguage}_${currentPage}`;

    if (cacheRef.current[cacheKey]) {
      const cached = cacheRef.current[cacheKey];
      setArticles(cached.articles);
      setTotalPages(cached.totalPages);
      setTotalCount(cached.total);
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);
    const controller = new AbortController();

    const loadData = async () => {
      try {
        let endpoint = "";
        const langParam = selectedLanguage !== "all" ? `&language=${encodeURIComponent(selectedLanguage)}` : "";

        if (isSearch) {
          endpoint = `/articles/search?q=${encodeURIComponent(debouncedQuery)}&page=${currentPage}&limit=9${langParam}`;
        } else {
          endpoint = `/articles/?page=${currentPage}&limit=9${langParam}`;
        }

        const url = getApiUrl(endpoint);
        const res = await fetch(url, { signal: controller.signal });

        if (res.ok) {
          const data: ApiArticlesResponse = await res.json();
          if (isMounted) {
            const list = (data.articles ?? []).filter(
              (a: ApiArticle) => (!a.status || a.status === "published") && !a.is_removed
            );
            const pages = data.totalPages ?? Math.max(1, Math.ceil(list.length / 9));
            const total = data.total ?? (pages * 9);

            cacheRef.current[cacheKey] = { articles: list, totalPages: pages, total };
            setArticles(list);
            setTotalPages(pages);
            setTotalCount(total);
          }
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.error("Failed to fetch articles:", err);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [currentPage, debouncedQuery, selectedLanguage, initialArticles, initialTotalPages, initialTotal]);

  // Language options list
  const languageOptions = useMemo(() => {
    const defaultCodes = [
      { code: "all", name: t("allLanguages") || "All Languages" },
      { code: "en-IN", name: "English" },
      { code: "hi-IN", name: "हिन्दी (Hindi)" },
      { code: "bn-IN", name: "বাংলা (Bengali)" },
      { code: "ta-IN", name: "தமிழ் (Tamil)" },
      { code: "te-IN", name: "తెలుగు (Telugu)" },
      { code: "mr-IN", name: "मराठी (Marathi)" },
    ];

    const seen = new Set(defaultCodes.map((d) => d.code));
    const extra: { code: string; name: string }[] = [];

    initialArticles.forEach((a) => {
      const code = a.language || "en-IN";
      if (!seen.has(code)) {
        seen.add(code);
        extra.push({ code, name: formatLanguageName(code) });
      }
    });

    return [...defaultCodes, ...extra];
  }, [initialArticles, t]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setSelectedLanguage("all");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const el = document.getElementById("articles-grid-top");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activePage = Math.min(currentPage, Math.max(1, totalPages));

  return (
    <div style={{ width: "100%" }} id="articles-grid-top">
      {/* ── Search & Language Filter Controls Card ── */}
      <div
        style={{
          background: "var(--explorer-surface, #ffffff)",
          border: "1px solid var(--explorer-border, #e2e8f0)",
          borderRadius: "20px",
          padding: "24px",
          marginBottom: "36px",
          boxShadow: "var(--explorer-card-shadow, 0 4px 20px rgba(0,0,0,0.05))",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* Search Bar Row */}
        <div style={{ position: "relative", width: "100%" }}>
          <div
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              pointerEvents: "none",
            }}
          >
            <Search size={18} color={searchFocused ? "#0d9488" : "#94a3b8"} />
          </div>

          <input
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={t("searchPlaceholder")}
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "var(--explorer-bg, #f8fafc)",
              border: searchFocused ? "1.5px solid #0d9488" : "1.5px solid var(--explorer-border, #e2e8f0)",
              borderRadius: "14px",
              padding: "14px 44px 14px 46px",
              fontSize: "0.95rem",
              color: "var(--explorer-text-primary, #0f172a)",
              outline: "none",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              boxShadow: searchFocused ? "0 0 16px rgba(13, 148, 136, 0.15)" : "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              right: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            {isLoading && (
              <Loader2 size={18} className="animate-spin text-teal-600" />
            )}

            {searchQuery && !isLoading && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear search"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--explorer-text-muted, #64748b)",
                  cursor: "pointer",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                  borderRadius: "6px",
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Language Filter Row */}
        <div
          style={{
            borderTop: "1px solid var(--explorer-border, #e2e8f0)",
            paddingTop: "18px",
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginRight: "6px",
              color: "var(--explorer-text-secondary, #475569)",
              fontSize: "0.82rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              flexShrink: 0,
            }}
          >
            <Globe size={15} color="#0d9488" />
            <span>{t("filterLanguage")}:</span>
          </div>

          {/* Language Tabs */}
          {languageOptions.map((item) => {
            const isSelected = selectedLanguage === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => handleLanguageChange(item.code)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderRadius: "50px",
                  fontSize: "0.82rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  border: isSelected ? "1px solid transparent" : "1px solid var(--explorer-border, #e2e8f0)",
                  background: isSelected
                    ? "linear-gradient(135deg, #0d9488 0%, #7c3aed 100%)"
                    : "var(--explorer-bg, #f8fafc)",
                  color: isSelected ? "#ffffff" : "var(--explorer-text-secondary, #475569)",
                  boxShadow: isSelected ? "0 4px 16px rgba(13, 148, 136, 0.25)" : "none",
                }}
              >
                <span>{item.name}</span>
                {item.code === "all" && (
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontFamily: "monospace",
                      padding: "2px 7px",
                      borderRadius: "20px",
                      background: isSelected ? "rgba(255, 255, 255, 0.25)" : "var(--explorer-surface-hover, #f1f5f9)",
                      color: isSelected ? "#ffffff" : "var(--explorer-text-secondary, #475569)",
                    }}
                  >
                    {totalCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Results Summary Header ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "28px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              color: "var(--explorer-text-primary, #0f172a)",
              margin: 0,
              fontFamily: '"Orbitron", "Rajdhani", system-ui, sans-serif',
            }}
          >
            {debouncedQuery ? `Search Results for "${debouncedQuery}"` : t("allArticles")}
          </h2>
          <span
            style={{
              fontSize: "0.78rem",
              fontWeight: 800,
              padding: "4px 12px",
              borderRadius: "50px",
              background: "rgba(13, 148, 136, 0.12)",
              border: "1px solid rgba(13, 148, 136, 0.3)",
              color: "#0d9488",
              letterSpacing: "0.04em",
            }}
          >
            {totalCount === 1
              ? t("showingSingleCount", { count: 1 })
              : t("showingCount", { count: articles.length, total: totalCount })}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {(searchQuery || selectedLanguage !== "all") && (
            <button
              type="button"
              onClick={clearAllFilters}
              style={{
                background: "transparent",
                border: "none",
                color: "#f0006a",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              {t("clearFilters")}
            </button>
          )}

          {totalPages > 1 && (
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--explorer-text-muted, #64748b)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontFamily: "monospace",
              }}
            >
              {t("pageOf", { current: activePage, total: totalPages })}
            </span>
          )}
        </div>
      </div>

      {/* ── Articles Grid / Empty State ── */}
      {articles.length === 0 ? (
        <div
          style={{
            background: "var(--explorer-surface, #ffffff)",
            border: "1.5px dashed var(--explorer-border, #e2e8f0)",
            borderRadius: "20px",
            padding: "64px 32px",
            textAlign: "center",
            color: "var(--explorer-text-secondary, #475569)",
            boxShadow: "var(--explorer-card-shadow, 0 4px 20px rgba(0,0,0,0.05))",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🔍</div>
          <p style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--explorer-text-primary, #0f172a)", margin: "0 0 6px" }}>
            {t("noResults")}
          </p>
          <p style={{ fontSize: "0.9rem", color: "var(--explorer-text-muted, #64748b)", maxWidth: "480px", margin: "0 auto 24px" }}>
            {t("noResultsSuggestion")}
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            style={{
              padding: "10px 22px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #00e5ff 0%, #7c3aed 100%)",
              color: "#ffffff",
              fontSize: "0.85rem",
              fontWeight: 800,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(0, 229, 255, 0.25)",
            }}
          >
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <>
          <HealthcareAdSlot
            placement="articles-listing-banner"
            variant="compact"
            locale={locale}
            className="mb-6"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "24px",
              opacity: isLoading ? 0.6 : 1,
              transition: "opacity 0.2s ease",
            }}
          >
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article._id} article={article} locale={locale} />
            ))}
          </div>

          {articles.length > 3 && (
            <>
              <HealthcareAdSlot
                placement="articles-listing-in-feed"
                variant="in-feed"
                locale={locale}
                className="my-6"
              />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: "24px",
                  opacity: isLoading ? 0.6 : 1,
                  transition: "opacity 0.2s ease",
                }}
              >
                {articles.slice(3).map((article) => (
                  <ArticleCard key={article._id} article={article} locale={locale} />
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div
          style={{
            marginTop: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {/* Previous */}
          {activePage > 1 ? (
            <button
              type="button"
              onClick={() => handlePageChange(activePage - 1)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "var(--explorer-text-primary, #0f172a)",
                background: "var(--explorer-surface, #ffffff)",
                border: "1px solid var(--explorer-border, #e2e8f0)",
                borderRadius: "10px",
                cursor: "pointer",
                boxShadow: "var(--explorer-card-shadow, 0 2px 8px rgba(0,0,0,0.04))",
              }}
            >
              <ChevronLeft size={16} />
              {t("previous")}
            </button>
          ) : (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "var(--explorer-text-muted, #94a3b8)",
                background: "var(--explorer-bg, #f8fafc)",
                border: "1px solid var(--explorer-border, #e2e8f0)",
                borderRadius: "10px",
                cursor: "not-allowed",
                opacity: 0.6,
              }}
            >
              <ChevronLeft size={16} />
              {t("previous")}
            </span>
          )}

          {/* Page numbers with smart windowing */}
          {getVisiblePages(activePage, totalPages).map((p, idx) => {
            if (typeof p === "string") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  style={{
                    width: "36px",
                    textAlign: "center",
                    color: "var(--explorer-text-muted, #94a3b8)",
                    fontWeight: 700,
                  }}
                >
                  ...
                </span>
              );
            }
            const isCurrent = p === activePage;
            return (
              <button
                key={p}
                type="button"
                onClick={() => handlePageChange(p)}
                style={{
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  borderRadius: "10px",
                  cursor: "pointer",
                  background: isCurrent ? "#7c3aed" : "var(--explorer-surface, #ffffff)",
                  color: isCurrent ? "#ffffff" : "var(--explorer-text-secondary, #475569)",
                  border: isCurrent ? "1px solid #7c3aed" : "1px solid var(--explorer-border, #e2e8f0)",
                  boxShadow: isCurrent
                    ? "0 4px 14px rgba(124, 58, 237, 0.35)"
                    : "var(--explorer-card-shadow, 0 2px 6px rgba(0,0,0,0.03))",
                }}
              >
                {p}
              </button>
            );
          })}

          {/* Next */}
          {activePage < totalPages ? (
            <button
              type="button"
              onClick={() => handlePageChange(activePage + 1)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "var(--explorer-text-primary, #0f172a)",
                background: "var(--explorer-surface, #ffffff)",
                border: "1px solid var(--explorer-border, #e2e8f0)",
                borderRadius: "10px",
                cursor: "pointer",
                boxShadow: "var(--explorer-card-shadow, 0 2px 8px rgba(0,0,0,0.04))",
              }}
            >
              {t("next")}
              <ChevronRight size={16} />
            </button>
          ) : (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 18px",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "var(--explorer-text-muted, #94a3b8)",
                background: "var(--explorer-bg, #f8fafc)",
                border: "1px solid var(--explorer-border, #e2e8f0)",
                borderRadius: "10px",
                cursor: "not-allowed",
                opacity: 0.6,
              }}
            >
              {t("next")}
              <ChevronRight size={16} />
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function ArticleCard({ article, locale }: { article: ApiArticle; locale: string }) {
  const t = useTranslations("articles");

  const date = article.publishedDate
    ? format(parseISO(article.publishedDate), "MMM d, yyyy")
    : "Recent";

  const imageUrl = resolveArticleImageUrl(article.imageUtils, {
    title: article.title,
    category: article.tags?.[0]?.name,
  });

  const languageBadge = formatLanguageName(article.language);
  const articleHref = `/${locale}/articles/${article.pb_recordId || article._id}`;

  return (
    <Link
      href={articleHref}
      style={{
        background: "var(--explorer-surface, #ffffff)",
        border: "1px solid var(--explorer-border, #e2e8f0)",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        textDecoration: "none",
        boxShadow: "var(--explorer-card-shadow, 0 4px 16px rgba(0,0,0,0.04))",
        transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
      }}
      className="group hover:-translate-y-1 hover:border-[#0d9488]"
    >
      {/* Thumbnail */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          overflow: "hidden",
          background: "var(--explorer-surface-hover, #f1f5f9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={imageUrl}
            alt={article.title}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => {
              e.currentTarget.src =
                "https://raw.githubusercontent.com/SB2318/UltimateHealth-DataSources/refs/heads/main/assets/356561546-ddbcd3a4-8c14-449f-8fd8-c9eb63b65908.png";
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, rgba(13, 148, 136, 0.12), rgba(124, 58, 237, 0.1))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
            }}
          >
            📋
          </div>
        )}

        {/* Language Badge overlay on thumbnail */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            background: "rgba(255, 255, 255, 0.92)",
            border: "1px solid rgba(13, 148, 136, 0.35)",
            color: "#0d9488",
            padding: "3px 10px",
            borderRadius: "50px",
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "0.04em",
            backdropFilter: "blur(6px)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <Globe size={11} />
          <span>{languageBadge}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "22px", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
          {article.tags?.length > 0 ? (
            article.tags.map((tag) => (
              <span
                key={tag._id}
                style={{
                  display: "inline-block",
                  padding: "3px 10px",
                  borderRadius: "50px",
                  fontSize: "11px",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  background: "rgba(13, 148, 136, 0.08)",
                  color: "#0d9488",
                  border: "1px solid rgba(13, 148, 136, 0.25)",
                }}
              >
                {tag.name}
              </span>
            ))
          ) : (
            <span
              style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: "50px",
                fontSize: "11px",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                background: "var(--explorer-surface-hover, #f1f5f9)",
                color: "var(--explorer-text-secondary, #475569)",
                border: "1px solid var(--explorer-border, #e2e8f0)",
              }}
            >
              {t("generalTag")}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 800,
            color: "var(--explorer-text-primary, #0f172a)",
            lineHeight: 1.35,
            marginBottom: "10px",
          }}
        >
          {article.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.875rem",
            color: "var(--explorer-text-secondary, #475569)",
            lineHeight: 1.6,
            flex: 1,
            marginBottom: "20px",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {article.description}
        </p>

        {/* Footer Meta */}
        <div
          style={{
            paddingTop: "14px",
            borderTop: "1px solid var(--explorer-border, #e2e8f0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "0.78rem",
            color: "var(--explorer-text-muted, #64748b)",
          }}
        >
          <span style={{ fontWeight: 600, color: "var(--explorer-text-primary, #0f172a)" }}>
            {article.authorId?.user_name || article.authorName || t("communityAuthor")}
          </span>
          <time dateTime={article.publishedDate}>{date}</time>
        </div>
      </div>
    </Link>
  );
}
