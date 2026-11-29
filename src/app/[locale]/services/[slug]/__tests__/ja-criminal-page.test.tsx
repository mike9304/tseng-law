import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resolveSeoPageText } from '@/lib/seo-page-copy';

import { getAttorneyProfile, primaryAttorneySlug } from '@/data/attorney-profiles';
import { getJapaneseServiceDetail } from '@/data/service-details-ja';
import { getServiceArea } from '@/data/service-details';
import {
  CONSULTATION_EMAIL,
  getConsultationPublicMailto,
} from '@/lib/consultation/public-contact';
import ServiceDetailPage, { generateMetadata } from '../page';

const SITE_URL = 'https://tseng-law.com';
const CONSULTATION_MAILTO_HREF = getConsultationPublicMailto('ja').replace(/&/g, '&amp;');

const navigationMocks = vi.hoisted(() => ({
  notFound: vi.fn((): never => {
    throw new Error('NEXT_NOT_FOUND');
  }),
  permanentRedirect: vi.fn((destination: string): never => {
    throw new Error(`NEXT_REDIRECT:${destination}`);
  }),
}));

const sourceMocks = vi.hoisted(() => ({
  readBySlug: vi.fn(),
  readRecords: vi.fn(),
}));

const visibilityMock = vi.hoisted(() => ({
  read: vi.fn(async () => ({
    persisted: true,
    revision: 1,
    savedAt: '2026-07-25T00:00:00.000Z',
    visibleBlockIds: [
      'service-areas.item.hero',
      'service-areas.item.body',
      'service-areas.item.seo',
    ],
  })),
}));

vi.mock('next/navigation', () => ({
  notFound: navigationMocks.notFound,
  permanentRedirect: navigationMocks.permanentRedirect,
}));

vi.mock('@/lib/builder/services/source', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/builder/services/source')>();
  return {
    ...actual,
    readServiceAreaSourceRecordBySlug: sourceMocks.readBySlug,
    readServiceAreaSourceRecords: sourceMocks.readRecords,
  };
});

vi.mock('@/lib/builder/dynamic-template-drafts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/builder/dynamic-template-drafts')>();
  return {
    ...actual,
    readBuilderDynamicTemplatePublishedBlockVisibility: visibilityMock.read,
  };
});

describe('Japanese criminal service-detail route', () => {
  beforeEach(() => {
    navigationMocks.notFound.mockClear();
    navigationMocks.permanentRedirect.mockClear();
    sourceMocks.readBySlug.mockReset();
    sourceMocks.readRecords.mockReset();
    visibilityMock.read.mockClear();
  });

  it('publishes exact Japanese metadata with canonical locale and all alternates', async () => {
    const approved = getJapaneseServiceDetail('criminal');
    expect(approved).toBeDefined();
    const expectedDescription = approved!.intro.length > 160
      ? `${approved!.intro.slice(0, 159).trimEnd()}…`
      : approved!.intro;

    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: 'ja', slug: 'criminal' }),
    });

    const expected = resolveSeoPageText('/ja/services/criminal', {
      title: approved!.title,
      description: expectedDescription,
    });
    expect(metadata.title).toEqual(expected.title);
    expect(metadata.description).toBe(expected.description);
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/ja/services/criminal`);
    expect(metadata.other?.['content-language']).toBe('ja');
    expect(metadata.openGraph).toMatchObject({
      title: expected.socialTitle,
      description: expected.description,
      url: `${SITE_URL}/ja/services/criminal`,
      locale: 'ja_JP',
    });
    expect(metadata.alternates?.languages).toEqual({
      ko: `${SITE_URL}/ko/services/criminal`,
      'zh-Hant': `${SITE_URL}/zh-hant/services/criminal`,
      en: `${SITE_URL}/en/services/criminal`,
      ja: `${SITE_URL}/ja/services/criminal`,
      'x-default': `${SITE_URL}/en/services/criminal`,
    });
    expect(sourceMocks.readBySlug).not.toHaveBeenCalled();
  });

  it('renders the Japanese guidance, related columns and board without an unverified review claim', async () => {
    const approved = getJapaneseServiceDetail('criminal');
    const base = getServiceArea('criminal');
    const attorney = getAttorneyProfile('ja', primaryAttorneySlug);
    expect(approved).toBeDefined();
    expect(base).toBeDefined();
    expect(attorney).toBeDefined();
    expect(approved!.keyPoints).toHaveLength(5);
    expect(base!.columnSlugs).toHaveLength(4);

    const page = await ServiceDetailPage({
      params: Promise.resolve({ locale: 'ja', slug: 'criminal' }),
    });
    const html = renderToStaticMarkup(page);

    expect(html).toContain(approved!.title);
    expect(html).toContain(approved!.subtitle);
    expect(html).toContain(approved!.intro);
    let previousPointIndex = -1;
    for (const point of approved!.keyPoints) {
      const pointIndex = html.indexOf(point);
      expect(pointIndex).toBeGreaterThan(previousPointIndex);
      previousPointIndex = pointIndex;
    }

    for (const label of [
      '← サービス一覧へ',
      '主なポイント',
      '担当弁護士',
      '法律相談',
      `${CONSULTATION_EMAIL} へ、ご相談内容の簡潔な概要をメールでお送りください。機微情報は弁護士の指示後にご提出ください。`,
      'お問い合わせ',
      'ホーム',
      '取扱業務',
    ]) {
      expect(html).toContain(label);
    }

    expect(html).toContain(attorney!.name);
    expect(html).toContain('href="/ja/lawyers/wei-tseng"');
    expect(html).toContain(`href="${CONSULTATION_MAILTO_HREF}"`);
    expect(CONSULTATION_MAILTO_HREF.startsWith(`mailto:${CONSULTATION_EMAIL}?`)).toBe(true);
    expect(html).not.toContain('お問い合わせフォームからお申し込みください');
    expect(html).not.toContain('href="tel:');
    expect(html).not.toMatch(/kakao|line\.me|lin\.ee/i);
    expect(html).toContain('href="/ja/criminal-litigation"');
    expect(html).not.toContain('が内容を確認し、関連コラムと相談窓口をご案内しています。');
    expect(html).not.toContain('この分野の関連コラムを準備中です。');

    for (const slug of base!.columnSlugs) expect(html).toContain(`href="/ja/columns/${slug}"`);

    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"@type":"LegalService"');
    expect(html).toContain('"@type":"Person"');
    expect(html).toContain(`${SITE_URL}/ja/services/criminal`);
    expect(html).toContain(`${SITE_URL}/ja/lawyers/wei-tseng`);
    expect(html).toContain(`${SITE_URL}/ja/contact`);

    for (const staleText of [
      base!.intro.ko,
      base!.intro['zh-hant'],
      base!.intro.en,
    ]) {
      expect(html).not.toContain(staleText);
    }
    for (const englishLabel of [
      'Back to services',
      'Key Points',
      'Book Consultation',
      'Read full article',
      'Columns for this practice area are being prepared.',
    ]) {
      expect(html).not.toContain(englishLabel);
    }

    expect(sourceMocks.readBySlug).not.toHaveBeenCalled();
    expect(sourceMocks.readRecords).not.toHaveBeenCalled();
    expect(visibilityMock.read).toHaveBeenCalledWith(
      'service-areas.item-template',
      'en',
    );
  });

  it('redirects normalized Japanese casing to the canonical criminal path', async () => {
    await expect(ServiceDetailPage({
      params: Promise.resolve({ locale: 'ja', slug: 'CRIMINAL' }),
    })).rejects.toThrow('NEXT_REDIRECT:/ja/services/criminal');

    expect(navigationMocks.permanentRedirect).toHaveBeenCalledWith(
      '/ja/services/criminal',
    );
    expect(sourceMocks.readBySlug).not.toHaveBeenCalled();
    expect(visibilityMock.read).not.toHaveBeenCalled();
  });
});
