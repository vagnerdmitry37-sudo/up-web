import { CircleDotIcon, MapPinIcon } from "lucide-react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { ProductDetails } from "@/lib/api/models";
import { translate } from "@/lib/translations";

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
    <ItemGroup aria-label="Route">
      {stops.map((stop, index) => {
        const StopIcon = index === 0 ? CircleDotIcon : MapPinIcon;
        return (
          <Item key={index} role="listitem" size="sm" className="px-0">
            <ItemMedia variant="icon" className="self-start text-primary">
              <StopIcon aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="line-clamp-none">{stop.label}</ItemTitle>
              <ItemDescription className="line-clamp-none">{stop.place}</ItemDescription>
            </ItemContent>
          </Item>
        );
      })}
    </ItemGroup>
  );
};
