import Image from "next/image";
import Link from "next/link";
import { ImageOffIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProductType } from "@/lib/api/models";
import type { Product } from "@/lib/products";
import { localizedPath, type SiteLanguage } from "@/lib/i18n/languages";
import { ItemTitle, MutedText } from "@/components/Typography";

const gridClassName = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";
const coverClassName = "relative aspect-[4/3] w-full overflow-hidden bg-muted";
const coverSizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";
const COVERS_IN_WIDEST_FIRST_ROW = 3;

type ProductGridProps = {
  language: SiteLanguage;
  products: Product[];
  coverUrls: Map<string, string>;
  productTypeLabels: Map<ProductType, string>;
  priceTexts: Map<string, string>;
};

export const ProductGrid = ({
  language,
  products,
  coverUrls,
  productTypeLabels,
  priceTexts,
}: ProductGridProps) => {
  return (
    <ul className={gridClassName}>
      {products.map((product, index) => {
        const coverUrl = coverUrls.get(product.id);
        const isInFirstRow = index < COVERS_IN_WIDEST_FIRST_ROW;
        return (
          <li key={product.id}>
            <Link
              href={localizedPath(language, `/products/${product.id}`)}
              className="flex h-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <div className={coverClassName}>
                {coverUrl ? (
                  <Image
                    src={coverUrl}
                    alt=""
                    fill
                    sizes={coverSizes}
                    loading={isInFirstRow ? "eager" : "lazy"}
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <ImageOffIcon
                    aria-hidden="true"
                    className="absolute inset-0 m-auto size-8 text-muted-foreground"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <Badge variant="secondary">{productTypeLabels.get(product.type)}</Badge>
                <ItemTitle>{product.name}</ItemTitle>
                <MutedText className="line-clamp-3 break-words">
                  {product.shortDescription || product.seoDescription}
                </MutedText>
                {priceTexts.has(product.id) && (
                  <p className="mt-auto pt-2 font-semibold">{priceTexts.get(product.id)}</p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export const ProductGridSkeleton = ({ label }: { label: string }) => {
  return (
    <ul className={gridClassName} aria-busy="true" aria-label={label}>
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-xl border">
          <div className={`${coverClassName} animate-pulse`} />
          <div className="flex flex-col gap-2 p-5">
            <div className="h-3 w-1/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </div>
        </li>
      ))}
    </ul>
  );
};
