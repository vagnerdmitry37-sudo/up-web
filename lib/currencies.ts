import { cacheLife } from "next/cache";
import { cookies } from "next/headers";
import { apiUrl } from "@/lib/api/api-url";
import type { PricingType, ProductPrice, PublicCurrency } from "@/lib/api/models";
import { CURRENCY_COOKIE } from "@/lib/currency-cookie";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { SiteLanguage } from "@/lib/i18n/languages";

const currencyByLanguage: Partial<Record<SiteLanguage, string>> = { cs: "CZK" };

export const getCurrencies = async (): Promise<PublicCurrency[]> => {
  "use cache";
  cacheLife("hours");
  const response = await fetch(apiUrl("/api/currencies/public"));
  if (!response.ok) {
    throw new Error(`Failed to fetch currencies: ${response.status}`);
  }
  return response.json();
};

export const getCurrency = async (language: SiteLanguage): Promise<string | undefined> => {
  const cookieStore = await cookies();
  const currencies = await getCurrencies();
  const isOffered = (code: string | undefined) =>
    currencies.some((currency) => currency.code === code);
  const chosen = cookieStore.get(CURRENCY_COOKIE)?.value;
  if (isOffered(chosen)) return chosen;
  const preferred = currencyByLanguage[language];
  if (isOffered(preferred)) return preferred;
  return currencies.find((currency) => currency.isBase)?.code;
};

export const priceIn = (prices: ProductPrice[], currencyCode: string | undefined) =>
  prices.find((price) => price.currencyCode === currencyCode);

export const pricingUnit = (dictionary: Dictionary, pricingType: PricingType) =>
  pricingType === "PerGroup" ? dictionary.product.perGroup : dictionary.product.perPerson;
