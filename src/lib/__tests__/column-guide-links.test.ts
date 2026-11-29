import { describe, expect, it } from 'vitest';
import { landingKindForTopic, seaBusinessLinkFor, siteLandingLink } from '@/lib/column-guide-links';
import { seaBusinessContent } from '@/data/sea-business-guidance';
import { getAllColumnPosts, getAllIssuePosts } from '@/lib/columns';

describe('article → service landing links', () => {
  it.each(['litigation', 'criminal'] as const)('%s articles sit under litigation', (topic) => {
    expect(landingKindForTopic(topic)).toBe('litigation');
  });

  it.each(['company', 'tax'] as const)('%s articles sit under company setup', (topic) => {
    expect(landingKindForTopic(topic)).toBe('company');
  });

  it.each(['family', 'inheritance', 'labor', 'visa', 'lawyer', 'entertainment', 'other', undefined] as const)(
    '%s articles keep the general links',
    (topic) => {
      expect(landingKindForTopic(topic)).toBeNull();
    },
  );

  it('builds localized landing links for the four site languages', () => {
    expect(siteLandingLink('ja', 'litigation')).toEqual({ href: '/ja/taiwan-litigation-lawyer', label: '台湾訴訟' });
    expect(siteLandingLink('ko', 'company')).toEqual({ href: '/ko/taiwan-company-setup-lawyer', label: '대만 회사설립' });
    expect(siteLandingLink('zh-hant', 'lawyer')).toEqual({ href: '/zh-hant/taiwan-lawyer', label: '台灣律師' });
    expect(siteLandingLink('en', 'litigation').href).toBe('/en/taiwan-litigation-lawyer');
  });

  it('links a Southeast Asian company article to company setup in the same language', () => {
    expect(seaBusinessLinkFor('ms', { topic: 'company', slug: 'any-company-article' })).toEqual({
      href: '/ms/company-setup',
      label: seaBusinessContent.ms['company-setup'].title,
    });
  });

  it('links only debt-recovery articles to debt collection', () => {
    const loan = getAllColumnPosts('vi').find((post) => post.slug === 'taiwan-loan-to-friend-without-contract-payment-order');
    expect(loan).toBeDefined();
    expect(seaBusinessLinkFor('vi', loan!)).toEqual({
      href: '/vi/debt-collection',
      label: seaBusinessContent.vi['debt-collection'].title,
    });

    // A litigation-topic issue about a criminal investigation has nothing to do with collecting a debt.
    const investigation = getAllIssuePosts('vi').find((post) => post.slug.includes('dormitory-dog-meat-investigation'));
    expect(investigation?.topic).toBe('litigation');
    expect(seaBusinessLinkFor('vi', investigation!)).toBeNull();
  });

  it('adds no business link for other topics or for languages without those pages', () => {
    expect(seaBusinessLinkFor('vi', { topic: 'tax', slug: 'a-tax-article' })).toBeNull();
    expect(seaBusinessLinkFor('ms', { topic: 'visa', slug: 'a-visa-article' })).toBeNull();
    expect(seaBusinessLinkFor('vi', { slug: 'no-topic' })).toBeNull();
    expect(seaBusinessLinkFor('de', { topic: 'company', slug: 'any-company-article' })).toBeNull();
    expect(seaBusinessLinkFor('ko', { topic: 'company', slug: 'any-company-article' })).toBeNull();
  });
});
