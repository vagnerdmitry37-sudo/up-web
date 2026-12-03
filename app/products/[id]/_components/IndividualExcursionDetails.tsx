import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const IndividualExcursionDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  return (
    <ProductDetails
      product={product}
      typeLabel={typeLabel}
      planTitle="Itinerary"
      meetingPointsTitle="Meeting point"
    />
  );
};
