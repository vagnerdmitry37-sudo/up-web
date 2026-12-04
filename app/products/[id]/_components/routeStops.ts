import type { ProductDetails } from "@/lib/api/models";
import { translate } from "@/lib/translations";

export type RouteStop = {
  label: string;
  place: string;
};

export const productRouteStops = ({ individualTransfer }: ProductDetails): RouteStop[] => {
  if (!individualTransfer) return [];
  return [
    { label: "From", place: translate(individualTransfer.from) ?? "" },
    { label: "To", place: translate(individualTransfer.to) ?? "" },
  ].filter((stop) => stop.place);
};
