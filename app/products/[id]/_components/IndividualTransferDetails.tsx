import { Card, CardContent } from "@/components/ui/card";
import type { ProductDetails as ProductDetailsData } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { textVariants } from "@/components/Typography";
import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const IndividualTransferDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  return (
    <ProductDetails
      product={product}
      typeLabel={typeLabel}
      planTitle="Route"
      meetingPointsTitle="Meeting point"
      summary={<TransferRoute product={product} />}
    />
  );
};

const TransferRoute = ({ product }: { product: ProductDetailsData }) => {
  if (!product.individualTransfer) return null;

  return (
    <Card>
      <CardContent>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
          <dt className={textVariants({ variant: "muted" })}>From</dt>
          <dd className={textVariants({ variant: "body", className: "break-words" })}>
            {translate(product.individualTransfer.from)}
          </dd>
          <dt className={textVariants({ variant: "muted" })}>To</dt>
          <dd className={textVariants({ variant: "body", className: "break-words" })}>
            {translate(product.individualTransfer.to)}
          </dd>
        </dl>
      </CardContent>
    </Card>
  );
};
