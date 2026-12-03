import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import type { ProductDetails as ProductDetailsData } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { ProductGallery } from "./ProductGallery";
import { ProductMeetingPoints } from "./ProductMeetingPoints";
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
  meetingPointsTitle?: string;
  summary?: ReactNode;
  children?: ReactNode;
};

export const ProductDetails = ({
  product,
  typeLabel,
  planTitle = "Plan",
  meetingPointsTitle = "Meeting points",
  summary,
  children,
}: ProductDetailsProps) => {
  const name = translate(product.name) ?? "";

  return (
    <article className="flex flex-col gap-10">
      <div className={layoutClassName}>
        <div className={summaryColumnClassName}>
          <Badge variant="secondary">{typeLabel}</Badge>
          <h1 className="text-2xl font-semibold tracking-tight break-words sm:text-3xl">
            {name}
          </h1>
          <p className="break-words text-muted-foreground">
            {translate(product.shortDescription)}
          </p>
          {summary}
        </div>
        <div className={galleryColumnClassName}>
          <ProductGallery images={product.images} productName={name} />
        </div>
      </div>

      <div className="flex max-w-3xl flex-col gap-8">
        <ProductTextSection title="Description" html={translate(product.description)} />
        <ProductTextSection title={planTitle} html={translate(product.plan)} />
        <ProductTextSection title="What's included" html={translate(product.included)} />
        <ProductTextSection title="Not included" html={translate(product.notIncluded)} />
        {children}
        <ProductMeetingPoints title={meetingPointsTitle} meetingPoints={product.meetingPoints} />
      </div>
    </article>
  );
};
