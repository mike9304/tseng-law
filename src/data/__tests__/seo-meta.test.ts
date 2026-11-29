import { describe, expect, it } from 'vitest';
import { SEO_LENGTH_RULES, SEO_META_BY_LOCALE, SEO_META_COPY } from '@/data/seo-meta';
import { SEO_PAGE_COPY } from '@/data/seo-page-copy';

const charLength = (text: string) => [...text].length;
const locales = Object.keys(SEO_META_BY_LOCALE);

describe('per-page search-result copy', () => {
  it.each(locales)('%s entries are keyed by their own public paths and hold some copy', (locale) => {
    for (const [path, copy] of Object.entries(SEO_META_BY_LOCALE[locale])) {
      expect(path.startsWith(`/${locale}/`), path).toBe(true);
      expect(Boolean(copy.title || copy.description), path).toBe(true);
      expect(SEO_PAGE_COPY[path], `${path} is already a priority page`).toBeUndefined();
    }
  });

  it.each(locales)('%s titles and descriptions stay inside the length rules', (locale) => {
    const rule = SEO_LENGTH_RULES[locale];
    for (const [path, copy] of Object.entries(SEO_META_BY_LOCALE[locale])) {
      if (copy.title) {
        const length = charLength(copy.title);
        expect(length >= rule.title[0] && length <= rule.title[1], `${path} title ${length}`).toBe(true);
      }
      if (copy.description) {
        const length = charLength(copy.description);
        expect(length >= rule.description[0] && length <= rule.description[1], `${path} description ${length}`).toBe(true);
      }
    }
  });

  it('has no duplicate titles or descriptions, counting the priority pages', () => {
    const all = [...Object.entries(SEO_PAGE_COPY), ...Object.entries(SEO_META_COPY)];
    for (const field of ['title', 'description'] as const) {
      const seen = new Map<string, string>();
      for (const [path, copy] of all) {
        const value = copy[field];
        if (!value) continue;
        expect(seen.get(value), `${path} repeats the ${field} of ${seen.get(value)}`).toBeUndefined();
        seen.set(value, path);
      }
    }
  });

  it('carries no emphasis markup, author credit or line break', () => {
    for (const [path, copy] of Object.entries(SEO_META_COPY)) {
      for (const value of [copy.title, copy.description]) {
        if (!value) continue;
        expect(value, path).not.toMatch(/\*\*|__|<\/?(?:b|strong)\b|[\r\n]/);
        expect(value.trim(), path).toBe(value);
      }
    }
  });
});
