import { cacheLife } from "next/cache";
import { apiUrl } from "@/lib/api/api-url";
import type { ProductType, ReferenceData } from "@/lib/api/models";
import { apiLanguages, type SiteLanguage } from "@/lib/i18n/languages";

const getReferenceData = async (language: SiteLanguage): Promise<ReferenceData> => {
  "use cache";
  cacheLife("hours");
  const response = await fetch(apiUrl(`/api/reference-data?language=${apiLanguages[language]}`));
  if (!response.ok) {
    throw new Error(`Failed to fetch reference data: ${response.status}`);
  }
  return response.json();
};

export const getProductTypeLabels = async (
  language: SiteLanguage,
): Promise<Map<ProductType, string>> => {
  const { productTypes } = await getReferenceData(language);
  return new Map(productTypes.map(({ value, label }) => [value, label]));
};
