/**
 * Helpers for bilingual content collections.
 *
 * Convention: an English entry lives at `products/sonic-logging-tube.md`
 * (id `sonic-logging-tube`); its Chinese sibling lives at
 * `products/zh/sonic-logging-tube.md` (id `zh/sonic-logging-tube`,
 * frontmatter `lang: zh`). Both share the same base slug, so the URL path is
 * identical apart from the /zh prefix — which makes language toggling trivial.
 */
import type { Lang } from './ui';

/** Strip the `zh/` id prefix to get the shared base slug used in URLs. */
export function baseSlug(id: string): string {
  return id.replace(/^zh\//, '');
}

/** Collection filter: keep only entries in the given locale (default = en). */
export function inLang(lang: Lang) {
  return ({ data }: { data: { lang?: Lang; draft?: boolean } }) =>
    !data.draft && (data.lang ?? 'en') === lang;
}
