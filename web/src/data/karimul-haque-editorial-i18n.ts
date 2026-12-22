import type { FullEditorialData } from "./karimul-haque-editorial";
import { KARIMUL_HAQUE_EDITORIAL } from "./karimul-haque-editorial";
import { INDIC_EDITORIALS } from "./karimul-haque-editorial-indic";
import { INTL_EDITORIALS } from "./karimul-haque-editorial-intl";

const LOCALIZED_EDITORIALS = {
  ...INDIC_EDITORIALS,
  ...INTL_EDITORIALS,
};

export function getLocalizedKarimulEditorial(locale?: string): FullEditorialData {
  if (!locale || !LOCALIZED_EDITORIALS[locale]) {
    return KARIMUL_HAQUE_EDITORIAL;
  }
  const loc = LOCALIZED_EDITORIALS[locale];
  return {
    ...KARIMUL_HAQUE_EDITORIAL,
    title: loc.title,
    subtitle: loc.subtitle,
    location: loc.location,
    category: loc.category,
    recognition: loc.recognition,
    readButtonLabel: loc.readButtonLabel,
    verifiedBadgeLabel: loc.verifiedBadgeLabel,
    sourcesHeading: loc.sourcesHeading,
    editorialNote: loc.editorialNote,
    sections: loc.sections,
  };
}
