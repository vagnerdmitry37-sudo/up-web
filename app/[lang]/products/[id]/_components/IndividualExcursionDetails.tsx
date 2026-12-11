import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { translate } from "@/lib/translations";
import { ProductBookingCard } from "./ProductBookingCard";
import { ProductDetailsLayout, type ProductTypeDetailsProps } from "./ProductDetailsLayout";
import { ProductGallery } from "./ProductGallery";
import { ProductInclusions } from "./ProductInclusions";
import { ProductMainSections } from "./ProductMainSections";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
import { ProductPlan } from "./ProductPlan";
import { ProductTextSection } from "./ProductTextSection";

export const IndividualExcursionDetails = async ({ product, typeLabel }: ProductTypeDetailsProps) => {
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
          orderLabel={dictionary.product.bookExcursion}
        />
      }
      aside={<ProductMeetingPoints meetingPoints={product.meetingPoints} />}
    >
      <ProductInclusions
        included={translate(product.included, language)}
        notIncluded={translate(product.notIncluded, language)}
      />
      <ProductMainSections>
        <ProductPlan title={dictionary.product.itinerary} steps={product.planSteps} departures={product.departures} />
        <ProductGallery
          images={product.images}
          productName={name}
          labels={{ photos: dictionary.product.photos, photoOf: dictionary.product.photoOf }}
        />
        <ProductTextSection title={dictionary.product.aboutExcursion} html={translate(product.description, language)} />
      </ProductMainSections>
    </ProductDetailsLayout>
  );
};
