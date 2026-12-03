import type { ProductDetails } from "@/lib/api/models";

export type TranslatedText = ProductDetails["name"];

export const CONTENT_LANGUAGE = "en";

export const translate = (
  texts: TranslatedText,
  language: string = CONTENT_LANGUAGE,
): string | undefined => texts[language];
