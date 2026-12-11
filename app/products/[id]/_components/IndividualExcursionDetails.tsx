import { translate } from "@/lib/translations";
import { ProductBookingCard } from "./ProductBookingCard";
import { ProductDetailsLayout, type ProductTypeDetailsProps } from "./ProductDetailsLayout";
import { ProductGallery } from "./ProductGallery";
import { ProductInclusions } from "./ProductInclusions";
import { ProductMainSections } from "./ProductMainSections";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
import { ProductPlan } from "./ProductPlan";
import { ProductTextSection } from "./ProductTextSection";

export const IndividualExcursionDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  const name = translate(product.name) ?? "";

  return (
    <ProductDetailsLayout
      summary={
        <ProductBookingCard
          product={product}
          name={name}
          typeLabel={typeLabel}
          orderLabel="Book excursion"
        />
      }
      aside={<ProductMeetingPoints meetingPoints={product.meetingPoints} />}
    >
      <ProductInclusions
        included={translate(product.included)}
        notIncluded={translate(product.notIncluded)}
      />
      <ProductMainSections>
        <ProductPlan title="Itinerary" steps={product.planSteps} departures={product.departures} />
        <ProductGallery images={product.images} productName={name} />
        <ProductTextSection title="About this excursion" html={translate(product.description)} />
      </ProductMainSections>
    </ProductDetailsLayout>
  );
};
