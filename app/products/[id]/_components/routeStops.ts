import type { ProductDetails } from "@/lib/api/models";
import { translate } from "@/lib/translations";

export type RouteStop = {
  label: string;
  place: string;
};

export const productRouteStops = ({ from, to }: ProductDetails): RouteStop[] =>
  [
    { label: "From", place: translate(from) ?? "" },
    { label: "To", place: translate(to) ?? "" },
  ].filter((stop) => stop.place);
