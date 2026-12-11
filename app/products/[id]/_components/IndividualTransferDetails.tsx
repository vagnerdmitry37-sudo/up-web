import { translate } from "@/lib/translations";
import { ProductBookingCard } from "./ProductBookingCard";
import { ProductDetailsLayout, type ProductTypeDetailsProps } from "./ProductDetailsLayout";
import { ProductInclusions } from "./ProductInclusions";
import { ProductMainSections } from "./ProductMainSections";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
import { ProductPlan } from "./ProductPlan";
import { ProductTextSection } from "./ProductTextSection";

export const IndividualTransferDetails = ({ product, typeLabel }: ProductTypeDetailsProps) => {
  const name = translate(product.name) ?? "";

  return (
    <ProductDetailsLayout
      summary={
        <ProductBookingCard
          product={product}
          name={name}
          typeLabel={typeLabel}
          orderLabel="Book transfer"
        />
      }
      aside={<ProductMeetingPoints meetingPoints={product.meetingPoints} />}
    >
      <ProductInclusions
        included={translate(product.included)}
        notIncluded={translate(product.notIncluded)}
      />
      <ProductMainSections>
        <ProductPlan title="How your transfer works" steps={product.planSteps} departures={product.departures} />
        <ProductTextSection title="About this transfer" html={translate(product.description)} />
      </ProductMainSections>
    </ProductDetailsLayout>
  );
};
