import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Cookie,
  Download,
  ExternalLink,
  EyeOff,
  Globe2,
  Headphones,
  Heart,
  HeartHandshake,
  Languages,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SiteHeader from '@/components/home/SiteHeader';
import { PageWrapper } from '@/components/layout';
import { Footer } from '@/components/ui/footer';
import HealthcareAdSlot from '@/components/ads/HealthcareAdSlot';
import AboutExploreActions from './AboutExploreActions';
import {
  BRAND_NAME,
  BRAND_MOTTO,
  FULL_SITE_URL,
  MEDICAL_DISCLAIMER_TEXT,
  getCanonicalUrl,
  getHreflangAlternates,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
}

interface StatItem {
  value: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  accentClass: string;
}

interface PrivacyPillar {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface FeatureItem {
  title: string;
  tag: string;
  description: string;
  href: string;
  actionLabel: string;
  icon: LucideIcon;
}

interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const REPO_URL = 'https://github.com/SB2318/UltimateHealth';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.anonymous.UltimateHealth';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  const canonical = getCanonicalUrl(locale, '/about');
  const alternates = getHreflangAlternates('/about');

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      title: `${t('metaTitle')} | ${BRAND_NAME}`,
      description: t('metaDescription'),
      url: canonical,
      siteName: `${BRAND_NAME} Blog`,
      locale,
      type: 'website',
      images: [
        {
          url: `${FULL_SITE_URL}/icon1.png`,
          width: 512,
          height: 512,
          alt: `${BRAND_NAME} — ${t('metaTitle')}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${t('metaTitle')} | ${BRAND_NAME}`,
      description: t('metaDescription'),
      images: [`${FULL_SITE_URL}/icon1.png`],
    },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  const canonical = getCanonicalUrl(locale, '/about');
  const breadcrumbsJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: getCanonicalUrl(locale) },
    { name: t('breadcrumbAbout'), url: canonical },
  ]);

  const aboutPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `${t('metaTitle')} — ${BRAND_NAME}`,
    description: t('metaDescription'),
    url: canonical,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: FULL_SITE_URL,
      slogan: BRAND_MOTTO,
    },
  };

  const stats: StatItem[] = [
    {
      value: t('statArticlesValue'),
      label: t('statArticlesLabel'),
      detail: t('statArticlesDetail'),
      icon: BookOpen,
      accentClass: 'from-purple-500/20 to-indigo-500/20 text-purple-600 dark:text-purple-400',
    },
    {
      value: t('statUsersValue'),
      label: t('statUsersLabel'),
      detail: t('statUsersDetail'),
      icon: Users,
      accentClass: 'from-blue-500/20 to-indigo-500/20 text-blue-600 dark:text-blue-400',
    },
    {
      value: t('statLanguagesValue'),
      label: t('statLanguagesLabel'),
      detail: t('statLanguagesDetail'),
      icon: Languages,
      accentClass: 'from-cyan-500/20 to-blue-500/20 text-cyan-700 dark:text-cyan-400',
    },
    {
      value: t('statCommunityValue'),
      label: t('statCommunityLabel'),
      detail: t('statCommunityDetail'),
      icon: Globe2,
      accentClass: 'from-violet-500/20 to-purple-500/20 text-violet-600 dark:text-violet-400',
    },
  ];

  const privacyPillars: PrivacyPillar[] = [
    {
      title: t('privacyPillar1Title'),
      description: t('privacyPillar1Desc'),
      icon: EyeOff,
    },
    {
      title: t('privacyPillar2Title'),
      description: t('privacyPillar2Desc'),
      icon: Cookie,
    },
    {
      title: t('privacyPillar3Title'),
      description: t('privacyPillar3Desc'),
      icon: Lock,
    },
  ];

  const features: FeatureItem[] = [
    {
      title: t('featurePublishingTitle'),
      tag: t('featurePublishingTag'),
      description: t('featurePublishingDesc'),
      href: `/${locale}/articles`,
      actionLabel: t('featurePublishingAction'),
      icon: Languages,
    },
    {
      title: t('featureModerationTitle'),
      tag: t('featureModerationTag'),
      description: t('featureModerationDesc'),
      href: `/${locale}/access-control`,
      actionLabel: t('featureModerationAction'),
      icon: Stethoscope,
    },
    {
      title: t('featurePodcastsTitle'),
      tag: t('featurePodcastsTag'),
      description: t('featurePodcastsDesc'),
      href: `/${locale}/podcasts`,
      actionLabel: t('featurePodcastsAction'),
      icon: Headphones,
    },
    {
      title: t('featureGlossaryTitle'),
      tag: t('featureGlossaryTag'),
      description: t('featureGlossaryDesc'),
      href: `/${locale}/medical-glossary`,
      actionLabel: t('featureGlossaryAction'),
      icon: Sparkles,
    },
  ];

  const values: ValueItem[] = [
    {
      title: t('valueOpenTitle'),
      description: t('valueOpenDesc'),
      icon: Code2,
    },
    {
      title: t('valueReviewTitle'),
      description: t('valueReviewDesc'),
      icon: ShieldCheck,
    },
    {
      title: t('valueDignityTitle'),
      description: t('valueDignityDesc'),
      icon: HeartHandshake,
    },
  ];

  const contributionWays = [
    t('contributeWay1'),
    t('contributeWay2'),
    t('contributeWay3'),
    t('contributeWay4'),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070916] dark:text-slate-100 overflow-x-hidden">
        {/* ── Hero Section ── */}
        <section
          aria-labelledby="about-hero-heading"
          className="relative pt-32! pb-20! px-6! border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-indigo-50/90 via-slate-50 to-slate-50 dark:from-[#0d122b] dark:via-[#110f29] dark:to-[#070916]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-gradient-to-r from-blue-600/15 via-purple-600/20 to-indigo-600/15 blur-3xl dark:from-blue-500/20 dark:via-purple-600/25 dark:to-indigo-500/20" />
          </div>

          <PageWrapper className="relative z-10 max-w-4xl! text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4! py-1.5! rounded-full text-xs font-bold uppercase tracking-widest mb-6! bg-indigo-100/90 text-indigo-700 border border-indigo-200 dark:bg-white/5 dark:text-indigo-300 dark:border-white/10 dark:backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('heroBadge')}</span>
            </div>

            <h1
              id="about-hero-heading"
              className="uh-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight mb-6!"
            >
              {t('heroTitlePrefix')}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                {t('heroTitleHighlight')}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto! text-center leading-relaxed mb-6!">
              {t('heroSubtitle')}
            </p>

            <p className="inline-block text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase px-4! py-1.5! rounded-full bg-purple-100/80 text-purple-800! border border-purple-200 dark:bg-purple-500/10 dark:text-purple-300! dark:border-purple-400/25 mb-10!">
              {t('motto')}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={`/${locale}/contribute`}
                id="about-hero-contribute-cta"
                className="inline-flex items-center gap-2 px-6! py-3.5! rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{t('ctaContribute')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href={`/${locale}/apps`}
                id="about-hero-download-cta"
                className="inline-flex items-center gap-2 px-6! py-3.5! rounded-xl font-bold text-sm text-slate-800 dark:text-white bg-white dark:bg-white/5 dark:backdrop-blur-md border border-slate-300 dark:border-white/15 hover:border-indigo-400 dark:hover:border-purple-400/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <span>{t('ctaDownload')}</span>
              </Link>

              <AboutExploreActions label={t('ctaExploreTour')} />
            </div>
          </PageWrapper>
        </section>

        {/* ── Verified Platform Snapshot ── */}
        <section
          aria-labelledby="about-stats-heading"
          className="py-16! px-6! border-b border-slate-200/80 dark:border-white/10"
        >
          <PageWrapper>
            <h2 id="about-stats-heading" className="sr-only">
              {t('statsHeading')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <article
                    key={stat.label}
                    className="rounded-2xl p-6! bg-white/90 dark:bg-white/5 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-sm hover:border-indigo-300 dark:hover:border-purple-400/40 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.accentClass} flex items-center justify-center mb-4!`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-3xl font-extrabold tracking-tight text-slate-900! dark:text-white! mb-1!">
                      {stat.value}
                    </p>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-indigo-700! dark:text-indigo-300! mb-1.5!">
                      {stat.label}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {stat.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </PageWrapper>
        </section>

        {/* ── Privacy-First & No Tracking Commitment ── */}
        <section
          aria-labelledby="about-privacy-heading"
          className="py-20! px-6! border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-indigo-50/40 to-white dark:from-[#0b1026]/80 dark:to-[#090c1c]"
        >
          <PageWrapper>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12!">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3! py-1! rounded-full text-xs font-bold uppercase tracking-widest mb-3! bg-emerald-100/90 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-400/25">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('privacyBadge')}</span>
                </div>
                <h2
                  id="about-privacy-heading"
                  className="uh-display text-3xl sm:text-4xl font-bold text-slate-900! dark:text-white! text-left! bg-none! [-webkit-background-clip:unset]! [-webkit-text-fill-color:currentColor]! mb-4!"
                >
                  {t('privacyTitle')}
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('privacySubtitle')}
                </p>
              </div>

              <Link
                href={`/${locale}/hipaa`}
                id="about-privacy-hipaa-link"
                className="inline-flex items-center gap-2 px-5! py-2.5! rounded-xl text-sm font-bold text-indigo-700 dark:text-indigo-200 bg-white dark:bg-white/5 border border-indigo-200 dark:border-white/15 hover:border-indigo-400 dark:hover:border-purple-400/50 transition-colors shrink-0 self-start lg:self-auto"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>{t('privacyAction')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {privacyPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="rounded-2xl p-6! bg-white dark:bg-white/5 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/15 to-blue-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4!">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2!">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </PageWrapper>
        </section>

        {/* ── Stories Beyond Headlines & Mission ── */}
        <section
          aria-labelledby="about-mission-heading"
          className="py-20! px-6! border-b border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#0b0e1f]/70"
        >
          <PageWrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600! dark:text-indigo-400!">
                {t('missionBadge')}
              </p>
              <h2
                id="about-mission-heading"
                className="uh-display text-3xl sm:text-4xl font-bold text-slate-900! dark:text-white! text-left! bg-none! [-webkit-background-clip:unset]! [-webkit-text-fill-color:currentColor]! leading-snug"
              >
                {t('missionTitle')}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('missionParagraph1')}
              </p>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('missionParagraph2')}
              </p>

              <div className="flex flex-wrap gap-3 pt-2!">
                <Link
                  href={`/${locale}/our-contributors`}
                  id="about-contributors-link"
                  className="inline-flex items-center gap-2 px-5! py-2.5! rounded-xl text-sm font-bold text-indigo-700 dark:text-indigo-200 bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-colors"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>{t('meetContributors')}</span>
                </Link>
              </div>
            </div>

            <aside
              aria-label={t('storiesCardTitle')}
              className="lg:col-span-5 rounded-2xl p-7! bg-gradient-to-br from-rose-50 via-white to-purple-50 dark:from-rose-950/35 dark:via-white/5 dark:to-purple-950/40 dark:backdrop-blur-md border border-rose-200/80 dark:border-rose-400/20 shadow-sm"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-3!">
                <Heart className="w-4 h-4" aria-hidden="true" />
                <span>{t('storiesBadge')}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3!">
                {t('storiesCardTitle')}
              </h3>
              <p className="text-sm italic text-slate-700 dark:text-slate-200 leading-relaxed mb-3!">
                &ldquo;{t('storiesQuote')}&rdquo;
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5!">
                {t('storiesCardBody')}
              </p>
              <Link
                href={`/${locale}/tribute`}
                id="about-tribute-link"
                className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700 dark:text-rose-300 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
              >
                <span>{t('storiesCardAction')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </aside>
          </PageWrapper>
        </section>

        {/* ── Ongoing Work & Ecosystem Features ── */}
        <section
          aria-labelledby="about-features-heading"
          className="py-20! px-6! border-b border-slate-200/80 dark:border-white/10"
        >
          <PageWrapper>
            <div className="max-w-2xl mb-12!">
              <p className="text-xs font-bold uppercase tracking-widest text-purple-600! dark:text-purple-400! mb-3!">
                {t('featuresBadge')}
              </p>
              <h2
                id="about-features-heading"
                className="uh-display text-3xl sm:text-4xl font-bold text-slate-900! dark:text-white! text-left! bg-none! [-webkit-background-clip:unset]! [-webkit-text-fill-color:currentColor]! mb-4!"
              >
                {t('featuresTitle')}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('featuresSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="group rounded-2xl p-7! bg-white dark:bg-white/5 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5!">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/20 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-semibold px-3! py-1! rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25">
                          {feature.tag}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5!">
                        {feature.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6!">
                        {feature.description}
                      </p>
                    </div>

                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-300 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors"
                    >
                      <span>{feature.actionLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                );
              })}
            </div>
          </PageWrapper>
        </section>

        {/* ── Open-Source Values, Review Transparency & Community Contributions ── */}
        <section
          aria-labelledby="about-opensource-heading"
          className="py-20! px-6! border-b border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#0b0e1f]/70"
        >
          <PageWrapper>
            <div className="max-w-2xl mb-12!">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600! dark:text-blue-400! mb-3!">
                {t('openSourceBadge')}
              </p>
              <h2
                id="about-opensource-heading"
                className="uh-display text-3xl sm:text-4xl font-bold text-slate-900! dark:text-white! text-left! bg-none! [-webkit-background-clip:unset]! [-webkit-text-fill-color:currentColor]! mb-4!"
              >
                {t('openSourceTitle')}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('openSourceSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10!">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article
                    key={value.title}
                    className="rounded-2xl p-6! bg-white dark:bg-white/5 dark:backdrop-blur-md border border-slate-200 dark:border-white/10"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/15 to-purple-500/20 text-purple-600 dark:text-purple-300 flex items-center justify-center mb-4!">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2!">
                      {value.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Educational & Review Clarification Notice */}
            <aside
              aria-label={t('disclaimerTitle')}
              className="rounded-2xl p-6! mb-10! bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-400/25"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-800! dark:text-amber-300! mb-2!">
                {t('disclaimerTitle')}
              </h3>
              <p className="text-sm text-slate-700! dark:text-slate-300! leading-relaxed">
                {t('disclaimerBody')} {MEDICAL_DISCLAIMER_TEXT}
              </p>
            </aside>

            <div className="rounded-2xl p-7! sm:p-8! bg-gradient-to-r from-indigo-50 via-white to-purple-50 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-purple-950/40 dark:backdrop-blur-md border border-indigo-200/80 dark:border-white/10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="flex flex-col gap-4 max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {t('howToContributeTitle')}
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {contributionWays.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5! shrink-0 text-indigo-600 dark:text-indigo-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href={`/${locale}/contribute`}
                    id="about-contribute-guide-cta"
                    className="inline-flex items-center gap-2 px-5! py-3! rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                  >
                    <span>{t('ctaContribute')}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="about-github-repo-link"
                    className="inline-flex items-center gap-2 px-5! py-3! rounded-xl text-sm font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 hover:border-indigo-400 dark:hover:border-purple-400/50 transition-colors"
                  >
                    <span>{t('viewGithub')}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </PageWrapper>
        </section>

        {/* ── Final CTA Banner ── */}
        <section aria-labelledby="about-cta-heading" className="py-20! px-6!">
          <PageWrapper className="max-w-5xl!">
            <div className="rounded-3xl p-8! sm:p-12! text-center bg-gradient-to-br from-indigo-600 via-purple-700 to-blue-700 text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_55%)]"
              />
              <div className="relative z-10 max-w-2xl mx-auto! flex flex-col items-center">
                <h2
                  id="about-cta-heading"
                  className="uh-display text-3xl sm:text-4xl font-extrabold text-white! dark:text-white! bg-none! [-webkit-background-clip:unset]! [-webkit-text-fill-color:#ffffff]! mb-4!"
                >
                  {t('finalCtaTitle')}
                </h2>
                <p className="text-base text-indigo-100! dark:text-indigo-100! leading-relaxed mb-8!">
                  {t('finalCtaSubtitle')}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href={`/${locale}/contribute`}
                    id="about-final-contribute-cta"
                    className="inline-flex items-center gap-2 px-6! py-3.5! rounded-xl font-bold text-sm bg-white text-indigo-700 hover:bg-indigo-50 shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span>{t('ctaContribute')}</span>
                  </Link>

                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="about-final-download-cta"
                    className="inline-flex items-center gap-2 px-6! py-3.5! rounded-xl font-bold text-sm bg-white/10 backdrop-blur-md border border-white/25 text-white hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t('ctaDownload')}</span>
                  </a>
                </div>
              </div>
            </div>
          </PageWrapper>
        </section>

        <HealthcareAdSlot
          placement="about-community-slot"
          variant="banner"
          locale={locale}
          className="py-6!"
        />
      </main>
      <Footer />
    </>
  );
}
