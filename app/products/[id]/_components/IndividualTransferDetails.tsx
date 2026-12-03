import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const IndividualTransferDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  return (
    <ProductDetails
      product={product}
      typeLabel={typeLabel}
      planTitle="Route"
      meetingPointsTitle="Meeting point"
    />
  );
};
