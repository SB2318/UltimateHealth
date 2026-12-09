'use client';

import { useLocale, useTranslations } from 'next-intl';
import MedicalGlossaryExplorer from './MedicalGlossaryExplorer';
import SiteHeader from '@/components/home/SiteHeader';
import { Footer } from '@/components/ui/footer';
import HealthcareAdSlot from '@/components/ads/HealthcareAdSlot';
import type { LocalizedGlossaryEntry } from '@/lib/glossary-service';

export default function MedicalGlossaryClient({
  initialEntries,
}: {
  initialEntries?: LocalizedGlossaryEntry[];
}) {
  const t = useTranslations('glossary');
  const locale = useLocale();

  return (
    <>
      <SiteHeader />
      <main
        style={{
          minHeight: '100vh',
          background: 'var(--explorer-bg, #f8fafc)',
          color: 'var(--explorer-text-primary, #0f172a)',
        }}
      >
        {/* ── Hero Section ── */}
        <section
          style={{
            paddingTop: '130px',
            paddingBottom: '40px',
            textAlign: 'center',
            borderBottom: '1px solid var(--explorer-border, #e2e8f0)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '20%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '600px',
              height: '350px',
              background:
                'radial-gradient(circle, rgba(13, 148, 136, 0.08) 0%, rgba(6, 182, 212, 0.03) 50%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          <div
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              padding: '0 24px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#0d9488',
                fontFamily: 'monospace',
                marginBottom: '16px',
              }}
            >
              {t('sectionBadge')}
            </p>
            <h1
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                color: 'var(--site-heading, #0f172a)',
                fontFamily: '"Orbitron", "Rajdhani", system-ui, sans-serif',
                margin: '16px auto 0',
                maxWidth: '800px',
              }}
            >
              {t('title')}
            </h1>
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.7,
                color: 'var(--explorer-text-secondary, #475569)',
                maxWidth: '640px',
                margin: '20px auto 0',
              }}
            >
              {t('description')}
            </p>

            {/* ── Contributor Attribution Badge ── */}
            <div
              style={{
                marginTop: '22px',
                display: 'inline-flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '9999px',
                background: 'var(--explorer-surface, #ffffff)',
                border: '1px solid var(--explorer-border, #e2e8f0)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                fontSize: '0.82rem',
                color: 'var(--explorer-text-secondary, #475569)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '0.95rem' }}>🩺</span>
                <span>Clinical categories & terms contributed by</span>
              </span>
              <a
                href="https://github.com/avrojitduttaj"
                target="_blank"
                rel="noopener noreferrer"
                title="View Contributor Profile: Avrojit Dutta (@avrojitduttaj)"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 700,
                  color: '#0d9488',
                  textDecoration: 'none',
                }}
              >
                <img
                  src="https://avatars.githubusercontent.com/u/239520617?v=4"
                  alt="Avrojit Dutta"
                  width={20}
                  height={20}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://github.com/avrojitduttaj.png';
                  }}
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '1px solid #0d9488',
                  }}
                />
                <span>AVROJIT DUTTA</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    padding: '2px 6px',
                    borderRadius: '6px',
                    background: 'rgba(13, 148, 136, 0.12)',
                    color: '#0d9488',
                    fontWeight: 800,
                  }}
                >
                  PR #1758
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ── Glossary Explorer ── */}
        <div
          style={{
            paddingBottom: '80px',
            paddingTop: '40px',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 16px',
            }}
          >
            <HealthcareAdSlot
              placement="glossary-directory-banner"
              variant="compact"
              locale={locale}
              className="mb-8"
            />
            <MedicalGlossaryExplorer initialEntries={initialEntries} />
          </div>
        </div>

        <HealthcareAdSlot
          placement="glossary-bottom-banner"
          variant="banner"
          locale={locale}
          className="my-6"
        />

        <Footer />
      </main>
    </>
  );
}
