import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { translate } from "@/lib/translations";
import { ProductBookingCard } from "./ProductBookingCard";
import { ProductDetailsLayout, type ProductTypeDetailsProps } from "./ProductDetailsLayout";
import { ProductInclusions } from "./ProductInclusions";
import { ProductMainSections } from "./ProductMainSections";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
import { ProductPlan } from "./ProductPlan";
import { ProductTextSection } from "./ProductTextSection";

export const IndividualTransferDetails = async ({ product, typeLabel }: ProductTypeDetailsProps) => {
  const language = await getLanguage();
  const dictionary = await getDictionary();
  const name = translate(product.name, language) ?? "";

  return (
    <ProductDetailsLayout
      summary={
        <ProductBookingCard
          product={product}
          name={name}
          typeLabel={typeLabel}
          orderLabel={dictionary.product.bookTransfer}
        />
      }
      aside={<ProductMeetingPoints meetingPoints={product.meetingPoints} />}
    >
      <ProductInclusions
        included={translate(product.included, language)}
        notIncluded={translate(product.notIncluded, language)}
      />
      <ProductMainSections>
        <ProductPlan title={dictionary.product.howTransferWorks} steps={product.planSteps} departures={product.departures} />
        <ProductTextSection title={dictionary.product.aboutTransfer} html={translate(product.description, language)} />
      </ProductMainSections>
    </ProductDetailsLayout>
  );
};
