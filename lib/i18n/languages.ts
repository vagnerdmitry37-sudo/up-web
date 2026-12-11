import type { InterfaceLanguage } from "@/lib/api/models";

export const siteLanguages = ["en", "cs", "ru"] as const;

export type SiteLanguage = (typeof siteLanguages)[number];

export const defaultSiteLanguage: SiteLanguage = "en";

export const LANGUAGE_COOKIE = "site-language";

export const locales: Record<SiteLanguage, string> = {
  en: "en-GB",
  cs: "cs-CZ",
  ru: "ru-RU",
};

export const languageNames: Record<SiteLanguage, string> = {
  en: "English",
  cs: "Čeština",
  ru: "Русский",
};

export const apiLanguages: Record<SiteLanguage, InterfaceLanguage> = {
  en: "English",
  cs: "Czech",
  ru: "Russian",
};

export const isSiteLanguage = (value: string | undefined): value is SiteLanguage =>
  siteLanguages.some((language) => language === value);

export const localizedPath = (language: SiteLanguage, path = "/") =>
  path === "/" ? `/${language}` : `/${language}${path}`;

export const pathWithoutLanguage = (pathname: string) => {
  const [, first, ...rest] = pathname.split("/");
  return isSiteLanguage(first) ? `/${rest.join("/")}` : pathname;
};

export const languageAlternates = (path = "/") =>
  Object.fromEntries(siteLanguages.map((language) => [language, localizedPath(language, path)]));
