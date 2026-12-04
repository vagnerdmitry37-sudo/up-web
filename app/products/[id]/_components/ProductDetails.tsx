import type { ReactNode } from "react";
import type { ProductDetails as ProductDetailsData } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { ProductBookingCard } from "./ProductBookingCard";
import { ProductGallery } from "./ProductGallery";
import { ProductInclusions } from "./ProductInclusions";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
import { ProductPlan } from "./ProductPlan";
import { ProductTextSection } from "./ProductTextSection";
import {
  galleryColumnClassName,
  layoutClassName,
  summaryColumnClassName,
} from "./productDetailsLayout";

export type ProductTypeDetailsProps = {
  product: ProductDetailsData;
  typeLabel: string | undefined;
};

type ProductDetailsProps = ProductTypeDetailsProps & {
  planTitle?: string;
  descriptionTitle?: string;
  meetingPointsTitle?: string;
  orderLabel?: string;
  children?: ReactNode;
};

export const ProductDetails = ({
  product,
  typeLabel,
  planTitle = "Plan",
  descriptionTitle = "Description",
  meetingPointsTitle = "Meeting points",
  orderLabel = "Book now",
  children,
}: ProductDetailsProps) => {
  const name = translate(product.name) ?? "";

  return (
    <article className="flex flex-col gap-10">
      <div className={layoutClassName}>
        <div className={summaryColumnClassName}>
          <ProductBookingCard
            product={product}
            name={name}
            typeLabel={typeLabel}
            orderLabel={orderLabel}
          />
        </div>
        <div className={galleryColumnClassName}>
          <ProductMeetingPoints
            title={meetingPointsTitle}
            meetingPoints={product.meetingPoints}
          />
        </div>
      </div>

      <ProductInclusions
        included={translate(product.included)}
        notIncluded={translate(product.notIncluded)}
      />

      <div className="flex max-w-3xl flex-col gap-8">
        <ProductPlan title={planTitle} steps={product.planSteps} />
        <ProductGallery images={product.images} productName={name} />
        <ProductTextSection
          title={descriptionTitle}
          html={translate(product.description)}
        />
        {children}
      </div>
    </article>
  );
};
