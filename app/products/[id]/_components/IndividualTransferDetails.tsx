import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const IndividualTransferDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  return (
    <ProductDetails
      product={product}
      typeLabel={typeLabel}
      planTitle="How your transfer works"
      meetingPointsTitle="Meeting point"
    />
  );
};
