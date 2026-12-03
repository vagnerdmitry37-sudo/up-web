import { CircleDotIcon, MapPinIcon } from "lucide-react";
import { ItemGroup } from "@/components/ui/item";
import type { ProductDetails } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { TitledItem } from "./TitledItem";

type RouteStop = {
  label: string;
  place: string;
};

const productRouteStops = ({ individualTransfer }: ProductDetails): RouteStop[] => {
  if (!individualTransfer) return [];
  return [
    { label: "From", place: translate(individualTransfer.from) ?? "" },
    { label: "To", place: translate(individualTransfer.to) ?? "" },
  ].filter((stop) => stop.place);
};

type RouteStopsProps = {
  product: ProductDetails;
};

export const RouteStops = ({ product }: RouteStopsProps) => {
  const stops = productRouteStops(product);
  if (stops.length === 0) return null;

  return (
    <ItemGroup aria-label="Route" className="flex-col md:flex-row">
      {stops.map((stop, index) => {
        const StopIcon = index === 0 ? CircleDotIcon : MapPinIcon;
        return (
          <TitledItem
            key={index}
            media={<StopIcon aria-hidden="true" />}
            mediaClassName="text-primary"
            title={stop.label}
            description={stop.place}
          />
        );
      })}
    </ItemGroup>
  );
};
