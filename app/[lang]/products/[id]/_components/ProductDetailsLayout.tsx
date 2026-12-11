import type { ReactNode } from "react";
import type { ProductDetails } from "@/lib/api/models";

export const layoutClassName = "grid gap-6 lg:grid-cols-12 lg:gap-8";
export const galleryColumnClassName = "lg:col-span-7";
export const summaryColumnClassName = "flex min-w-0 flex-col gap-4 lg:col-span-5";

export type ProductTypeDetailsProps = {
  product: ProductDetails;
  typeLabel: string | undefined;
};

type ProductDetailsLayoutProps = {
  summary: ReactNode;
  aside: ReactNode;
  children: ReactNode;
};

export const ProductDetailsLayout = ({ summary, aside, children }: ProductDetailsLayoutProps) => (
  <article className="flex flex-col gap-10">
    <div className={layoutClassName}>
      <div className={summaryColumnClassName}>{summary}</div>
      <div className={galleryColumnClassName}>{aside}</div>
    </div>
    {children}
  </article>
);
