/**
 * Search-result titles and descriptions for individual pages of the six focus languages, keyed by public path.
 * A `title` is complete (it already carries the firm name when one is wanted), so it bypasses the locale title
 * template. Either field may be absent: the page's own title or summary is then used.
 * Each entry restates what its own page says. `src/data/__tests__/seo-meta.test.ts` checks length and uniqueness.
 */
import en from './en.json';
import ja from './ja.json';
import ko from './ko.json';
import ms from './ms.json';
import vi from './vi.json';
import zhHant from './zh-hant.json';

export type SeoMetaCopy = { title?: string; description?: string };

export const SEO_META_BY_LOCALE: Readonly<Record<string, Readonly<Record<string, SeoMetaCopy>>>> = {
  ko,
  ja,
  'zh-hant': zhHant,
  en,
  vi,
  ms,
};

export const SEO_META_COPY: Readonly<Record<string, SeoMetaCopy>> = Object.assign(
  {},
  ...Object.values(SEO_META_BY_LOCALE),
);

/** Lengths the focus languages are written to; `scripts/audit-seo.mjs` reports pages outside them. */
export const SEO_LENGTH_RULES: Readonly<Record<string, { title: readonly [number, number]; description: readonly [number, number] }>> = {
  ko: { title: [30, 35], description: [110, 140] },
  ja: { title: [30, 35], description: [110, 140] },
  'zh-hant': { title: [30, 35], description: [110, 140] },
  en: { title: [55, 60], description: [145, 155] },
  vi: { title: [55, 60], description: [145, 155] },
  ms: { title: [55, 60], description: [145, 155] },
};
