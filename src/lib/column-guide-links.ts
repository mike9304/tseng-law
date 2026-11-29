import { seaBusinessContent } from '@/data/sea-business-guidance';
import type { ColumnTopic } from '@/lib/column-topics';
import type { SiteLocale } from '@/lib/locales';
import { isSeaBusinessLocale } from '@/lib/sea-business-routes';

export type GuideLink = { href: string; label: string };
export type LandingKind = 'lawyer' | 'litigation' | 'company';

// Family, inheritance and labor articles are often registration or compliance guides, so they keep the general links.
const DISPUTE_TOPICS: ReadonlySet<ColumnTopic> = new Set(['litigation', 'criminal']);
const BUSINESS_TOPICS: ReadonlySet<ColumnTopic> = new Set(['company', 'tax']);

/** Articles about recovering money owed, by slug: the only ones that belong under the debt-collection page. */
const DEBT_RECOVERY_SLUGS: ReadonlySet<string> = new Set([
  'taiwan-loan-to-friend-without-contract-payment-order',
  'taiwan-small-claims-procedure-under-100000',
]);

const LANDING_PATH: Record<LandingKind, string> = {
  lawyer: 'taiwan-lawyer',
  litigation: 'taiwan-litigation-lawyer',
  company: 'taiwan-company-setup-lawyer',
};

const LANDING_LABEL: Record<LandingKind, Record<SiteLocale, string>> = {
  lawyer: { ko: '대만 변호사', 'zh-hant': '台灣律師', ja: '台湾弁護士', en: 'Taiwan Lawyer' },
  litigation: { ko: '대만 소송', 'zh-hant': '台灣訴訟', ja: '台湾訴訟', en: 'Taiwan Litigation' },
  company: { ko: '대만 회사설립', 'zh-hant': '台灣公司設立', ja: '台湾会社設立', en: 'Taiwan Company Setup' },
};

/** The service landing page an article on `topic` belongs under, or null when neither fits. */
export function landingKindForTopic(topic: ColumnTopic | undefined): Exclude<LandingKind, 'lawyer'> | null {
  if (!topic) return null;
  if (DISPUTE_TOPICS.has(topic)) return 'litigation';
  if (BUSINESS_TOPICS.has(topic)) return 'company';
  return null;
}

export function siteLandingLink(locale: SiteLocale, kind: LandingKind): GuideLink {
  return { href: `/${locale}/${LANDING_PATH[kind]}`, label: LANDING_LABEL[kind][locale] };
}

/**
 * The Southeast Asian editions have two business pages. A company article links to company setup, and an
 * article about recovering a debt links to debt collection; every other article keeps the general links.
 */
export function seaBusinessLinkFor(locale: string, post: { topic?: ColumnTopic; slug: string }): GuideLink | null {
  if (!isSeaBusinessLocale(locale)) return null;
  const page = post.topic === 'company' ? 'company-setup' : DEBT_RECOVERY_SLUGS.has(post.slug) ? 'debt-collection' : null;
  return page ? { href: `/${locale}/${page}`, label: seaBusinessContent[locale][page].title } : null;
}
