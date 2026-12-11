import type { ProductDetails } from "@/lib/api/models";
import type { SiteLanguage } from "@/lib/i18n/languages";

export type TranslatedText = ProductDetails["name"];

export const translate = (
  texts: TranslatedText,
  language: SiteLanguage,
): string | undefined => texts[language] || Object.values(texts).find(Boolean);
