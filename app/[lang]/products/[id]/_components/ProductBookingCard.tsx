import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/Typography";
import { Separator } from "@/components/ui/separator";
import type { ProductDetails } from "@/lib/api/models";
import { getCurrency, priceIn, pricingUnit } from "@/lib/currencies";
import { format, formatDuration, formatMoney } from "@/lib/i18n/format";
import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { productRouteStops } from "./routeStops";
import { productCapacityRows } from "./vehicleCapacity";

type ProductBookingCardProps = {
  product: ProductDetails;
  name: string;
  typeLabel: string | undefined;
  orderLabel: string;
};

type SummaryRowProps = {
  label: string;
  value: string;
};

const DetailRow = ({ label, value }: SummaryRowProps) => (
  <div className="flex flex-col gap-0.5">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="font-medium">{value}</dd>
  </div>
);

const TotalRow = ({ label, value }: SummaryRowProps) => (
  <div className="flex items-center justify-between gap-4">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="text-right text-2xl font-semibold tracking-tight">
      {value}
    </dd>
  </div>
);

export const ProductBookingCard = async ({
  product,
  name,
  typeLabel,
  orderLabel,
}: ProductBookingCardProps) => {
  const language = await getLanguage();
  const dictionary = await getDictionary();
  const stops = productRouteStops(product, language, dictionary);
  const capacityRows = productCapacityRows(product, language, dictionary);
  const price = priceIn(product.prices, await getCurrency(language));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-start gap-2">
        {typeLabel && (
          <Badge variant="outline" className="rounded-full">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-primary"
            />
            {typeLabel}
          </Badge>
        )}
        <PageTitle>{name}</PageTitle>
      </div>
      <dl className="flex flex-col gap-3 rounded-xl bg-muted/50 p-4 text-sm">
        {stops.map((stop) => (
          <DetailRow key={stop.label} label={stop.label} value={stop.place} />
        ))}
        {product.durationMinutes ? (
          <DetailRow
            label={dictionary.product.duration}
            value={formatDuration(language, product.durationMinutes)}
          />
        ) : null}
        {capacityRows.map((row) => (
          <DetailRow key={row.label} label={row.label} value={row.value} />
        ))}
        {price && (
          <>
            <Separator className="my-1" />
            <TotalRow
              label={format(dictionary.product.price, {
                unit: pricingUnit(dictionary, product.pricingType),
              })}
              value={formatMoney(language, price.amount, price.currencyCode)}
            />
          </>
        )}
      </dl>
      <p className="text-sm text-muted-foreground">{dictionary.product.priceNote}</p>
      <Button type="button" size="lg" className="w-full">
        {orderLabel}
      </Button>
    </div>
  );
};
