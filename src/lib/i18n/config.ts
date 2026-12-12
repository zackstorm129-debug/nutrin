/**
 * i18n core (isomorphic — safe in server and client components).
 *
 * The locale is a cookie (`lang`), not a URL segment, so every existing
 * route, the sitemap, auth callbacks, and offline caching keep working.
 * Server components read it via `getLocale()` (src/lib/i18n/server.ts);
 * client components via `useLocale()` (src/lib/i18n/LocaleProvider.tsx).
 *
 * UI strings live in per-surface message modules (src/lib/i18n/messages/*)
 * as `{ en, zh, pt }` records; content prose is localized through the overlay
 * system in src/lib/l10n.ts.
 */

export const LOCALES = ["pt", "en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";
export const LOCALE_COOKIE = "lang";
/** ~1 year; refreshed on every toggle. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** One translatable string. */
export type Msg = { en: string; zh: string; pt: string };

/** A per-surface message module: flat map of ids → translations. */
export type Msgs = Record<string, Msg>;

/**
 * A message that may not (yet) have every locale — some large content
 * corpora (e.g. the BabySparks activity library) are only translated to
 * `en`/`zh` so far. `msg()` falls back to `en` rather than ever returning
 * `undefined`, so an untranslated entry shows in English instead of
 * crashing the page under a locale it hasn't been translated to yet.
 */
type LooseMsg = { en: string; zh?: string; pt?: string };

/** Resolve a single message, falling back to `en` if this locale is missing. */
export function msg(m: Msg | LooseMsg, locale: Locale): string {
  return (m as Partial<Record<Locale, string>>)[locale] ?? m.en;
}

/** Resolve a whole message module to plain strings for one locale. */
export function pick<T extends Msgs>(msgs: T, locale: Locale): { [K in keyof T]: string } {
  const out = {} as { [K in keyof T]: string };
  for (const key in msgs) out[key] = msgs[key][locale];
  return out;
}

/**
 * Join names into one phrase: "egg, toast and pear" in English, "ovo, torrada
 * e pera" in Portuguese, and the Chinese list separator plus 和 in Chinese.
 */
export function joinList(items: string[], locale: Locale): string {
  if (items.length <= 1) return items[0] ?? "";
  const sep = locale === "zh" ? "、" : ", ";
  const head = items.slice(0, -1).join(sep);
  const conjunction = locale === "zh" ? "和" : locale === "pt" ? " e " : " and ";
  return head + conjunction + items[items.length - 1];
}

/** Tiny `{name}` interpolation for count/name placeholders. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}
