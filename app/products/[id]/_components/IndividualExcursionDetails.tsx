import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const IndividualExcursionDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  return (
    <ProductDetails
      product={product}
      typeLabel={typeLabel}
      planTitle="Itinerary"
      descriptionTitle="About this excursion"
      meetingPointsTitle="Meeting point"
      orderLabel="Book excursion"
    />
  );
};
