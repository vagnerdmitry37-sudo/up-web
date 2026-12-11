import type { ProductDetails } from "@/lib/api/models";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { SiteLanguage } from "@/lib/i18n/languages";
import { translate } from "@/lib/translations";

export type RouteStop = {
  label: string;
  place: string;
};

export const productRouteStops = (
  { from, to }: ProductDetails,
  language: SiteLanguage,
  dictionary: Dictionary,
): RouteStop[] =>
  [
    { label: dictionary.product.from, place: translate(from, language) ?? "" },
    { label: dictionary.product.to, place: translate(to, language) ?? "" },
  ].filter((stop) => stop.place);
