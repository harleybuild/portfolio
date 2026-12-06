import config from "@/config";

/** Locales the site is published in. Keep in sync with `i18n.locales` in astro.config.ts. */
export const LOCALES = ["en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/**
 * Rest-param value for a locale in `[...locale]` routes.
 * The default locale has no URL segment, so its param is `undefined`.
 */
export function localeParam(locale: string): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale;
}

/**
 * Locale of a content entry, from the first segment of its id
 * (e.g. `"zh/foo"` → `"zh"`). Entries without a locale folder
 * fall back to the site language.
 */
export function getEntryLocale(id: string): string {
  const first = id.split("/")[0];
  return (LOCALES as readonly string[]).includes(first)
    ? first
    : config.site.lang;
}
