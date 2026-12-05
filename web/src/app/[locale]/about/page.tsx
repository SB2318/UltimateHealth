import type { Metadata } from 'next';
import { headers } from 'next/headers';
import AboutClient from './AboutClient';
import {
  BRAND_NAME,
  BRAND_MOTTO,
  BRAND_MISSION,
  FULL_SITE_URL,
  getCanonicalUrl,
  getHreflangAlternates,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const canonical = getCanonicalUrl(locale, '/about');
  const alternates = getHreflangAlternates('/about');

  return {
    title: `About ${BRAND_NAME} — Open-Source Health Knowledge Platform`,
    description: `Learn what ${BRAND_NAME} is, our mission to empower wellness through a global community, key multilingual features, and how to contribute.`,
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      title: `About ${BRAND_NAME} — ${BRAND_MOTTO}`,
      description: `${BRAND_NAME} is an open-source health knowledge platform empowering wellness through a global community. ${BRAND_MISSION}`,
      url: canonical,
      siteName: `${BRAND_NAME} Blog`,
      locale,
      type: 'website',
      images: [
        {
          url: `${FULL_SITE_URL}/icon1.png`,
          width: 512,
          height: 512,
          alt: `${BRAND_NAME} — Open-Source Health Knowledge Platform`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `About ${BRAND_NAME} — Open-Source Health Knowledge Platform`,
      description: `Empowering wellness through multilingual health publishing, community reviews, podcasts, and open-source collaboration.`,
      images: [`${FULL_SITE_URL}/icon1.png`],
    },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  const canonical = getCanonicalUrl(locale, '/about');
  const breadcrumbsJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: getCanonicalUrl(locale) },
    { name: 'About', url: canonical },
  ]);

  const aboutPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${BRAND_NAME}`,
    description: `${BRAND_NAME} is an open-source health knowledge platform empowering wellness through a global community across 9 languages.`,
    url: canonical,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: FULL_SITE_URL,
      slogan: BRAND_MOTTO,
    },
  };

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
      <AboutClient />
    </>
  );
}
