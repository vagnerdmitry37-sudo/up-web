import { ProductDetails, type ProductTypeDetailsProps } from "./ProductDetails";

export const GroupExcursionDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  return (
    <ProductDetails
      product={product}
      typeLabel={typeLabel}
      planTitle="Itinerary"
      descriptionTitle="About this excursion"
      orderLabel="Book excursion"
    />
  );
};
