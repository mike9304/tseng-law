import type { Metadata } from 'next';
import { SEO_LENGTH_RULES, SEO_META_COPY, type SeoMetaCopy } from '@/data/seo-meta';
import { LANGUAGE_NAMED_TITLE_PATHS, SEO_PAGE_COPY } from '@/data/seo-page-copy';
import { getPageTitleBrand } from '@/lib/seo';

const charLength = (text: string) => [...text].length;

/**
 * The locale layout appends ` | Firm name`. When that pushes a title past the length a search result shows and
 * the title alone already fits, the firm name is left off; Google prints the site name above the result anyway.
 */
function withoutBrandWhenTooLong(metadata: Metadata, pathname: string): Metadata {
  const locale = pathname.split('/')[1] ?? '';
  const rule = SEO_LENGTH_RULES[locale];
  if (!rule || typeof metadata.title !== 'string') return metadata;
  const [min, max] = rule.title;
  const own = charLength(metadata.title);
  const branded = own + charLength(` | ${getPageTitleBrand(locale as Parameters<typeof getPageTitleBrand>[0])}`);
  return branded > max && own >= min && own <= max ? { ...metadata, title: { absolute: metadata.title } } : metadata;
}

function languageName(pathname: string): string | null {
  const locale = pathname.split('/')[1];
  if (!locale) return null;
  try {
    return new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? null;
  } catch {
    return null;
  }
}

/** Adds the language's own name before the brand: `Page (polski) | Brand`. */
function addLanguageName(title: string, name: string): string {
  const brandIndex = title.lastIndexOf(' | ');
  return brandIndex < 0
    ? `${title} (${name})`
    : `${title.slice(0, brandIndex)} (${name})${title.slice(brandIndex)}`;
}

function withLanguageNamedTitle(metadata: Metadata, name: string): Metadata {
  const { title, openGraph, twitter } = metadata;
  let nextTitle = title;
  if (typeof title === 'string') {
    nextTitle = addLanguageName(title, name);
  } else if (title && 'absolute' in title && title.absolute) {
    nextTitle = { absolute: addLanguageName(title.absolute, name) };
  }
  const named = (value: unknown) => (typeof value === 'string' ? addLanguageName(value, name) : value);
  return {
    ...metadata,
    title: nextTitle,
    ...(openGraph ? { openGraph: { ...openGraph, title: named(openGraph.title) } as Metadata['openGraph'] } : {}),
    ...(twitter ? { twitter: { ...twitter, title: named(twitter.title) } as Metadata['twitter'] } : {}),
  };
}

/**
 * Applies the search-result copy written for the page at `pathname` (its public path, such as `/ko/faq`),
 * leaving every other field untouched. The caller names the path: a canonical URL can be set in page data
 * and may point elsewhere.
 */
export function withSeoPageCopy(metadata: Metadata, pathname: string): Metadata {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const copy: SeoMetaCopy | undefined = SEO_PAGE_COPY[path] ?? SEO_META_COPY[path];
  const title = copy?.title;
  const description = copy?.description;
  const text = { ...(title ? { title } : {}), ...(description ? { description } : {}) };
  const base: Metadata = copy
    ? {
        ...(title ? metadata : withoutBrandWhenTooLong(metadata, path)),
        ...(title ? { title: { absolute: title } } : {}),
        ...(description ? { description } : {}),
        ...(metadata.openGraph ? { openGraph: { ...metadata.openGraph, ...text } } : {}),
        ...(metadata.twitter ? { twitter: { ...metadata.twitter, ...text } } : {}),
      }
    : withoutBrandWhenTooLong(metadata, path);
  // A title written for this page alone is already distinct from its sibling languages.
  if (SEO_META_COPY[path]?.title || !LANGUAGE_NAMED_TITLE_PATHS.has(path)) return base;
  const name = languageName(path);
  return name ? withLanguageNamedTitle(base, name) : base;
}

/** The copy written for `pathname`, if any: the priority pages first, then the per-page store. */
export function getSeoPageCopy(pathname: string): SeoMetaCopy | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return SEO_PAGE_COPY[path] ?? SEO_META_COPY[path];
}

/**
 * The `<title>`, social title and description the page at `pathname` ends up with, given its own text.
 * Route tests compare a route's metadata with this, so they hold whether or not copy exists for the path.
 */
export function resolveSeoPageText(pathname: string, own: { title: string; description: string }) {
  const resolved = withSeoPageCopy({ ...own, openGraph: { ...own } }, pathname);
  return {
    title: resolved.title,
    socialTitle: resolved.openGraph?.title,
    description: resolved.description,
  };
}
