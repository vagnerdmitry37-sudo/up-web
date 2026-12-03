import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import type { ProductDetails as ProductDetailsData } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { PageTitle } from "@/components/Typography";
import { ProductGallery } from "./ProductGallery";
import { ProductInclusions } from "./ProductInclusions";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
import { ProductPlan } from "./ProductPlan";
import { ProductTextSection } from "./ProductTextSection";
import { RouteStops } from "./RouteStops";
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
  meetingPointsTitle?: string;
  children?: ReactNode;
};

export const ProductDetails = ({
  product,
  typeLabel,
  planTitle = "Plan",
  meetingPointsTitle = "Meeting points",
  children,
}: ProductDetailsProps) => {
  const name = translate(product.name) ?? "";

  return (
    <article className="flex flex-col gap-10">
      <div className={layoutClassName}>
        <div className={summaryColumnClassName}>
          <Badge variant="secondary">{typeLabel}</Badge>
          <PageTitle>{name}</PageTitle>
          <RouteStops product={product} />
        </div>
        <div className={galleryColumnClassName}>
          <ProductGallery images={product.images} productName={name} />
        </div>
      </div>

      <ProductInclusions
        included={translate(product.included)}
        notIncluded={translate(product.notIncluded)}
      />

      <div className="flex max-w-3xl flex-col gap-8">
        <ProductTextSection title="Description" html={translate(product.description)} />
        <ProductPlan title={planTitle} html={translate(product.plan)} />
        {children}
        <ProductMeetingPoints title={meetingPointsTitle} meetingPoints={product.meetingPoints} />
      </div>
    </article>
  );
};
