import type { Metadata } from 'next';
import { describe, expect, it } from 'vitest';
import { SEO_LENGTH_RULES, SEO_META_COPY } from '@/data/seo-meta';
import { LANGUAGE_NAMED_TITLE_PATHS, SEO_PAGE_COPY } from '@/data/seo-page-copy';
import { buildSeoMetadata } from '@/lib/seo';
import { withSeoPageCopy } from '@/lib/seo-page-copy';

const absoluteTitle = (metadata: Metadata) =>
  metadata.title && typeof metadata.title === 'object' && 'absolute' in metadata.title ? metadata.title.absolute : null;

const sample = (locale: 'ko' | 'en', path: string) =>
  buildSeoMetadata({ locale, title: '임의 제목', description: '임의 설명', path, images: '/images/sample.jpg' });

describe('withSeoPageCopy', () => {
  it('applies the copy of the path it is given, with or without a trailing slash', () => {
    const copy = SEO_PAGE_COPY['/ko/taiwan-lawyer'];
    for (const pathname of ['/ko/taiwan-lawyer', '/ko/taiwan-lawyer/']) {
      const result = withSeoPageCopy(sample('ko', '/taiwan-lawyer'), pathname);
      expect(absoluteTitle(result)).toBe(copy.title);
      expect(result.description).toBe(copy.description);
      expect(result.openGraph?.title).toBe(copy.title);
      expect(result.twitter?.description).toBe(copy.description);
    }
  });

  it('follows the named path, not a canonical URL that page data may point elsewhere', () => {
    const metadata: Metadata = {
      ...sample('ko', '/faq'),
      alternates: { canonical: 'https://another.example/ko/taiwan-lawyer' },
    };

    const result = withSeoPageCopy(metadata, '/ko/not-a-real-page');

    expect(result.title).toBe('임의 제목');
    expect(result.description).toBe('임의 설명');
    expect(result.alternates?.canonical).toBe('https://another.example/ko/taiwan-lawyer');
  });

  it('uses per-page copy that has only a description and keeps the page title and images', () => {
    const entry = Object.entries(SEO_META_COPY).find(([, copy]) => copy.description && !copy.title);
    expect(entry).toBeDefined();
    const [pathname, copy] = entry!;
    const metadata = sample('ko', '/columns/sample');

    const result = withSeoPageCopy(metadata, pathname);

    expect(result.description).toBe(copy.description);
    expect(result.openGraph?.description).toBe(copy.description);
    expect(result.openGraph?.title).toBe(metadata.openGraph?.title);
    expect(result.openGraph?.images).toEqual(metadata.openGraph?.images);
    expect(result.twitter?.images).toEqual(metadata.twitter?.images);
    expect(result.alternates).toEqual(metadata.alternates);
  });

  it('uses per-page copy that has only a title and keeps the page description', () => {
    const entry = Object.entries(SEO_META_COPY).find(([, copy]) => copy.title && !copy.description);
    expect(entry).toBeDefined();
    const [pathname, copy] = entry!;
    const metadata = sample('ko', '/columns/sample');

    const result = withSeoPageCopy(metadata, pathname);

    expect(absoluteTitle(result)).toBe(copy.title);
    expect(result.openGraph?.title).toBe(copy.title);
    expect(result.description).toBe('임의 설명');
    expect(result.openGraph?.description).toBe('임의 설명');
  });

  it('leaves the firm name off a title that only fits without it', () => {
    // 34 characters: inside 30–35 alone, 44 with " | 법무법인 호정".
    const title = '대만 이혼 후 자녀 호적 이전, 단독 친권자가 할 수 있는 일';
    expect([...title]).toHaveLength(34);
    const metadata = buildSeoMetadata({ locale: 'ko', title, description: '설명', path: '/columns/not-a-real-column' });

    expect(metadata.title).toBe(title);
    expect(absoluteTitle(withSeoPageCopy(metadata, '/ko/columns/not-a-real-column'))).toBe(title);
  });

  it('keeps the firm name when the title has room for it or is too long either way', () => {
    const short = buildSeoMetadata({ locale: 'ko', title: '대만 법인세 신고 기한과 가산세', description: '설명', path: '/columns/not-a-real-column' });
    expect(withSeoPageCopy(short, '/ko/columns/not-a-real-column').title).toBe('대만 법인세 신고 기한과 가산세');

    const long = '대만에서 이혼한 뒤 단독 친권자가 된 부모가 전 배우자 집에 있는 아이 호적을 혼자 옮길 수 있는지';
    const tooLong = buildSeoMetadata({ locale: 'ko', title: long, description: '설명', path: '/columns/not-a-real-column' });
    expect(withSeoPageCopy(tooLong, '/ko/columns/not-a-real-column').title).toBe(long);
  });

  it('applies the title rule only to the six focus languages', () => {
    const title = 'Was ein alleiniger Sorgeberechtigter nach der Scheidung selbst ummelden darf';
    const metadata = buildSeoMetadata({ locale: 'de' as never, title, description: 'Beschreibung', path: '/columns/not-a-real-column' });
    expect(withSeoPageCopy(metadata, '/de/columns/not-a-real-column').title).toBe(metadata.title);
  });

  it('does not append a language name to a title written for that page alone', () => {
    const named = [...LANGUAGE_NAMED_TITLE_PATHS].filter((pathname) => SEO_META_COPY[pathname]?.title);
    for (const pathname of named) {
      const locale = pathname.split('/')[1];
      const title = absoluteTitle(withSeoPageCopy(sample('en', '/about'), pathname));
      expect(title).toBe(SEO_META_COPY[pathname].title);
      expect([...title!].length, pathname).toBeLessThanOrEqual(SEO_LENGTH_RULES[locale].title[1]);
    }
  });
});
