import type { Metadata } from 'next';
import { headers } from 'next/headers';
import HipaaClient from './HipaaClient';
import {
  BRAND_NAME,
  FULL_SITE_URL,
  getCanonicalUrl,
  getHreflangAlternates,
  buildBreadcrumbJsonLd,
  MEDICAL_DISCLAIMER_TEXT,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const canonical = getCanonicalUrl(locale, '/hipaa');
  const alternates = getHreflangAlternates('/hipaa');

  return {
    title: 'Privacy & Data Protection Practices (HIPAA Alignment)',
    description:
      'Clarifies how HIPAA applies to UltimateHealth, our legal status (non-Covered Entity / educational platform), and the privacy and security safeguards implemented across the platform.',
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      title: `Privacy & Data Protection Practices | ${BRAND_NAME}`,
      description:
        'Legal status clarification on US HIPAA applicability, plus implemented encryption, access controls, and zero-tracking privacy safeguards on UltimateHealth.',
      url: canonical,
      siteName: BRAND_NAME,
      locale: locale,
      type: 'website',
      images: [
        {
          url: `${FULL_SITE_URL}/icon1.png`,
          width: 512,
          height: 512,
          alt: `${BRAND_NAME} Privacy & Data Protection Practices`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Privacy & Data Protection Practices | ${BRAND_NAME}`,
      description:
        'Clarification on HIPAA applicability and implemented privacy, encryption, and access-control practices on UltimateHealth.',
      images: [`${FULL_SITE_URL}/icon1.png`],
    },
  };
}

export default async function HipaaPage({ params }: PageProps) {
  const { locale } = await params;
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  const breadcrumbs = [
    { name: 'Home', url: `${FULL_SITE_URL}/${locale}` },
    { name: 'HIPAA Compliance', url: `${FULL_SITE_URL}/${locale}/hipaa` },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <HipaaClient />
    </>
  );
}
