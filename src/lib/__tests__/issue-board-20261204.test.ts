import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  ISSUE_BOARD_LOCALES,
  ISSUE_CONTENT_ROOT,
  getAllColumnPosts,
  getAllIssuePosts,
  getIssuePost,
  issueIdFromFilename,
  issueSlugFromFilename,
  type IssueBoardLocale,
} from '@/lib/columns';
import { PUBLIC_LOCALES_8, type PublicLocale8 } from '@/lib/public-guidance';
import { isAiAuthoredColumn } from '@/lib/ai-authored-columns';
import { COLUMN_TOPICS } from '@/lib/column-topics';

/** Planned slots; the lane can ship separately reviewed pieces one at a time. */
const EXPECTED: Partial<Record<IssueBoardLocale, number[]>> = {
  ko: [1, 2],
  ja: [3, 4],
  en: [5, 6],
  vi: [7, 8],
};

function issueFiles(locale: IssueBoardLocale): string[] {
  const dir = path.join(process.cwd(), ISSUE_CONTENT_ROOT, locale);
  return fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((file) => file.startsWith('ISSUE-20261204-') && file.endsWith('.md')).sort()
    : [];
}

const cases = ISSUE_BOARD_LOCALES.flatMap((locale) =>
  issueFiles(locale).map((file) => ({ locale, file, slug: issueSlugFromFilename(file) })),
);

describe('issue board 2026-12-04', () => {
  const expertiseSlugsByLocale = {} as Record<PublicLocale8, Set<string>>;

  beforeAll(() => {
    for (const locale of PUBLIC_LOCALES_8) {
      expertiseSlugsByLocale[locale] = new Set(getAllColumnPosts(locale).map((post) => post.slug));
    }
  }, 30_000);

  it('keeps available batch files in assigned markets with unique IDs and slugs', () => {
    for (const locale of ISSUE_BOARD_LOCALES) {
      const numbers = issueFiles(locale).map((file) => Number(file.match(/^ISSUE-\d{8}-(\d{2})-/)?.[1]));
      for (const number of numbers) {
        expect(EXPECTED[locale] ?? [], `${locale}: ${number}`).toContain(number);
      }
    }
    expect(cases.length).toBeGreaterThan(0);
    expect(cases.length).toBeLessThanOrEqual(8);
    expect(new Set(cases.map(({ file }) => issueIdFromFilename(file))).size).toBe(cases.length);
    expect(new Set(cases.map(({ slug }) => slug)).size).toBe(cases.length);
  });

  it.each(cases)('$locale/$file has complete metadata, paired media and no bold', ({ locale, file, slug }) => {
    expect(issueIdFromFilename(file)).toMatch(/^ISSUE-20261204-\d{2}$/);
    expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    const raw = fs.readFileSync(path.join(process.cwd(), ISSUE_CONTENT_ROOT, locale, file), 'utf8');
    const { data, content } = matter(raw);
    expect(data.published).toBe('2026-12-04');
    expect(data.lastmod).toBe('2026-12-04');
    expect(data.audience).toEqual([locale]);
    expect(data.author).toBe('legal-ai-assistant');
    expect(COLUMN_TOPICS).toContain(data.topic);
    expect(Array.isArray(data.faq) && data.faq.length).toBe(3);
    for (const faq of data.faq) {
      expect(typeof faq.q === 'string' && faq.q.trim().length > 0).toBe(true);
      expect(typeof faq.a === 'string' && faq.a.trim().length > 0).toBe(true);
    }
    expect(raw).not.toMatch(/\*\*|__[^\n]+__|<strong\b|<b\b/i);
    expect(content).not.toMatch(/\/Users\/|\bTODO\b|\bFIXME\b/);
    for (const field of ['title', 'seoTitle', 'summary', 'date_display', 'read_time', 'featured_image_alt', 'featured_image_caption']) {
      expect(typeof data[field] === 'string' && data[field].trim().length > 0, field).toBe(true);
    }
    expect(Array.isArray(data.categories) && data.categories.length > 0).toBe(true);
    const urls = [...content.matchAll(/\]\((https:\/\/[^\s)]+)\)/g)].map((match) => new URL(match[1]));
    expect(urls.some((url) => url.hostname === 'law.moj.gov.tw'
      && url.pathname === '/LawClass/LawSingle.aspx'
      && url.searchParams.has('pcode') && url.searchParams.has('flno'))).toBe(true);
    expect(urls.some((url) => url.hostname !== 'law.moj.gov.tw' && url.hostname !== 'tseng-law.com')).toBe(true);
    const imageBase = `/images/blog/${file.replace(/\.md$/, '')}/featured-01`;
    for (const [field, extension] of Object.entries({ featured_image: 'webp', social_image: 'jpg' })) {
      const imagePath = String(data[field]).replace(/^\.\.\/images\//, '/images/blog/');
      expect(imagePath, field).toBe(`${imageBase}.${extension}`);
      expect(fs.existsSync(path.join(process.cwd(), 'public', imagePath)), imagePath).toBe(true);
    }
  });

  it.each(cases)('$locale/$slug loads once on its issue board and not on expertise boards', ({ locale, file, slug }) => {
    const post = getIssuePost(slug, locale);
    expect(post).toBeDefined();
    expect(post?.publicationDate).toBe('2026-12-04');
    expect(post?.featuredImage).toBe(`/images/blog/${file.replace(/\.md$/, '')}/featured-01.webp`);
    expect(post?.socialImage).toBe(`/images/blog/${file.replace(/\.md$/, '')}/featured-01.jpg`);
    expect(isAiAuthoredColumn(post)).toBe(true);
    expect(getAllIssuePosts(locale).filter((item) => item.slug === slug)).toHaveLength(1);
    for (const other of PUBLIC_LOCALES_8) {
      expect(expertiseSlugsByLocale[other].has(slug), `${other}/${slug}`).toBe(false);
    }
  });
});
