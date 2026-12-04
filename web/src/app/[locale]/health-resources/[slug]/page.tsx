import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, ExternalLink } from "lucide-react";
import SiteHeader from "@/components/home/SiteHeader";
import { Footer } from "@/components/ui/footer";
import { fetchHealthResourceBySlug } from "@/lib/health-resources";
import {
  HEALTH_RESOURCES_DISCLAIMER,
  SOURCE_TYPE_LABELS,
  buildExternalLinkProps,
} from "@/lib/health-resources-helpers.mjs";
import {
  BRAND_NAME,
  FULL_SITE_URL,
  getCanonicalUrl,
  getHreflangAlternates,
  getRobotsNoIndex,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const resource = await fetchHealthResourceBySlug(slug);

  if (!resource) {
    return {
      title: "Resource Not Found",
      description: "The requested public health resource could not be found.",
      robots: getRobotsNoIndex(),
    };
  }

  const canonical = getCanonicalUrl(locale, `/health-resources/${slug}`);
  const alternates = getHreflangAlternates(`/health-resources/${slug}`);

  return {
    title: resource.title,
    description: resource.description || resource.title,
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      title: `${resource.title} | ${BRAND_NAME} Blog`,
      description: resource.description || resource.title,
      url: canonical,
      siteName: `${BRAND_NAME} Blog`,
      locale: locale,
      type: "website",
      images: [
        {
          url: `${FULL_SITE_URL}/icon1.png`,
          width: 512,
          height: 512,
          alt: resource.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${resource.title} | ${BRAND_NAME} Blog`,
      description: resource.description || resource.title,
      images: [`${FULL_SITE_URL}/icon1.png`],
    },
  };
}

export default async function HealthResourceDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const resource = await fetchHealthResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  const externalProps = resource.officialUrl
    ? buildExternalLinkProps(resource.officialUrl)
    : null;
  const directoryUrl = `/${locale}/health-resources`;

  const breadcrumbsJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: getCanonicalUrl(locale) },
    { name: "Public Health Resources", url: getCanonicalUrl(locale, "/health-resources") },
    { name: resource.title, url: getCanonicalUrl(locale, `/health-resources/${slug}`) },
  ]);

  const details: Array<{ label: string; value: string }> = [];
  if (resource.provider) details.push({ label: "Provider", value: resource.provider });
  if (resource.category) details.push({ label: "Category", value: resource.category });
  if (resource.region) details.push({ label: "Region", value: resource.region });
  if (resource.resourceType) details.push({ label: "Type", value: resource.resourceType });
  if (resource.eligibility) details.push({ label: "Eligibility", value: resource.eligibility });
  if (resource.lastVerifiedAt) {
    details.push({ label: "Last verified", value: resource.lastVerifiedAt });
  }

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white overflow-x-hidden">
        <div
          className="w-full px-6 sm:px-8 lg:px-10 pb-20 pt-28"
          style={{ maxWidth: "1080px", marginInline: "auto" }}
        >
          {/* Breadcrumb */}
          <Link
            href={directoryUrl}
            aria-label="Back to all public health resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All public health resources</span>
          </Link>

          {/* 2-Column Balanced Desktop Layout */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-10 items-start">
            {/* Left Main Content Column */}
            <div className="min-w-0">
              {/* Category & Source Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-teal-600/10 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300 border border-teal-600/15">
                  {resource.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <BadgeCheck size={13} aria-hidden="true" className="text-teal-600 dark:text-teal-400" />
                  {SOURCE_TYPE_LABELS[resource.sourceType]}
                </span>
                {resource.freeAccess ? (
                  <span className="inline-flex items-center rounded-full bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300 border border-emerald-600/15">
                    Free access
                  </span>
                ) : null}
              </div>

              {/* Balanced Title */}
              <h1 className="mt-5 text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-slate-900 dark:text-white">
                {resource.title}
              </h1>

              {/* Readable Description */}
              {resource.description ? (
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                  {resource.description}
                </p>
              ) : null}

              {/* Resource Information Card */}
              {details.length > 0 ? (
                <section className="mt-8" aria-labelledby="resource-info-heading">
                  <h2
                    id="resource-info-heading"
                    className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3"
                  >
                    Resource information
                  </h2>
                  <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900 shadow-2xs overflow-hidden">
                    {details.map((detail) => (
                      <div
                        key={detail.label}
                        className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                      >
                        <dt className="w-36 shrink-0 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {detail.label}
                        </dt>
                        <dd className="text-sm leading-relaxed text-slate-900 dark:text-slate-100 font-medium break-words">
                          {detail.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {/* Styled Tag Pills */}
              {resource.tags.length > 0 ? (
                <div className="mt-8">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    Topics &amp; Keywords
                  </h2>
                  <ul
                    aria-label="Tags"
                    className="flex flex-wrap gap-2"
                  >
                    {resource.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-2xs"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {/* Right Sticky Sidebar: Official CTA + Disclaimer */}
            <aside className="lg:sticky lg:top-28 space-y-6">
              {externalProps ? (
                <div className="rounded-2xl border border-teal-600/25 bg-white dark:bg-slate-900 p-6 shadow-sm">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Official resource
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Visit the official portal for verified details, eligibility, and direct access.
                  </p>
                  <a
                    {...externalProps}
                    aria-label={`Visit official source for ${resource.title} (opens in a new tab, leaves UltimateHealth)`}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-teal-500 dark:hover:bg-teal-600 shadow-xs"
                  >
                    <span>Visit official source</span>
                    <ExternalLink size={16} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab, leaves UltimateHealth)</span>
                  </a>
                </div>
              ) : null}

              <div
                role="note"
                aria-label="Disclaimer"
                className="rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-teal-600 bg-teal-50/50 dark:bg-teal-950/20 p-5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <strong className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Disclaimer
                </strong>
                {HEALTH_RESOURCES_DISCLAIMER}
              </div>
            </aside>
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
